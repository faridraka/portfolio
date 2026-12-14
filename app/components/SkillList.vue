<script setup lang="ts">
import gsap from "gsap";
import { skills } from "#shared/data/skills";

const { t } = useI18n();

const rail = useTemplateRef<HTMLUListElement>("rail");
const entered = useState("skills:entered", () => false);

let media: ReturnType<typeof gsap.matchMedia> | undefined;

onMounted(() => {
  const root = rail.value;
  if (!root) return;

  const chips = gsap.utils.toArray<HTMLElement>("[data-skill]", root);
  media = gsap.matchMedia();

  media.add("(prefers-reduced-motion: no-preference)", () => {
    if (entered.value) return;
    entered.value = true;

    gsap.from(chips, {
      autoAlpha: 0,
      y: 8,
      duration: 0.4,
      ease: "power2.out",
      stagger: 0.035,
      clearProps: "opacity,visibility,transform",
    });
  });

  media.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
    const PULL = 0.3;
    const STIFFNESS = 0.24;
    const DAMPING = 0.72;

    interface Spring {
      el: HTMLElement;
      x: number;
      y: number;
      vx: number;
      vy: number;
      tx: number;
      ty: number;
    }

    const springs: Spring[] = [];
    let running = false;

    const atRest = (s: Spring) =>
      s.tx === 0 &&
      s.ty === 0 &&
      Math.abs(s.x) < 0.01 &&
      Math.abs(s.y) < 0.01 &&
      Math.abs(s.vx) < 0.01 &&
      Math.abs(s.vy) < 0.01;

    const step = (_time: number, delta: number) => {
      const k = Math.min(delta, 50) / 16.667;

      for (const s of springs) {
        s.vx += (s.tx - s.x) * STIFFNESS * k;
        s.vy += (s.ty - s.y) * STIFFNESS * k;
        s.vx *= Math.pow(DAMPING, k);
        s.vy *= Math.pow(DAMPING, k);
        s.x += s.vx * k;
        s.y += s.vy * k;

        gsap.set(s.el, { x: s.x, y: s.y });
      }

      if (springs.every(atRest)) {
        gsap.ticker.remove(step);
        running = false;
      }
    };

    const wake = () => {
      if (running) return;
      running = true;
      gsap.ticker.add(step);
    };

    const cleanups = chips.map((chip) => {
      const mark = chip.querySelector<HTMLElement>("[data-skill-mark]");
      if (!mark) return () => {};

      const spring: Spring = { el: mark, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
      springs.push(spring);

      const move = (event: MouseEvent) => {
        const rect = chip.getBoundingClientRect();
        spring.tx = (event.clientX - (rect.left + rect.width / 2)) * PULL;
        spring.ty = (event.clientY - (rect.top + rect.height / 2)) * PULL;
        wake();
      };

      const release = () => {
        spring.tx = 0;
        spring.ty = 0;
        wake();
      };

      chip.addEventListener("mousemove", move);
      chip.addEventListener("mouseleave", release);

      return () => {
        chip.removeEventListener("mousemove", move);
        chip.removeEventListener("mouseleave", release);
        gsap.set(mark, { x: 0, y: 0 });
      };
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      gsap.ticker.remove(step);
      running = false;
    };
  });
});

onBeforeUnmount(() => {
  media?.revert();
});
</script>

<template>
  <section class="flex flex-col gap-2">
    <Header
      :title="t('Home.Skills.Title')"
      size="section"
      :description="t('Home.Skills.Description')"
      icon="boxicons:code-alt"
      :divider="false"
    >
      <template #actions>
        <p class="hidden font-mono text-xs tabular-nums text-muted sm:block">
          <span class="text-highlighted">{{ skills.length }}</span> {{ t("Home.Skills.Tools") }}
        </p>
      </template>
    </Header>

    <ul
      ref="rail"
      class="grid grid-cols-4 justify-items-center gap-y-4 sm:flex sm:flex-wrap sm:items-start sm:gap-x-5"
    >
      <li
        v-for="skill in skills"
        :key="skill.name"
        data-skill
        class="group flex w-full flex-col items-center sm:w-auto"
        :style="{
          '--brand': skill.brand,
          '--brand-dark': skill.brandDark ?? skill.brand,
        }"
      >
        <span
          data-skill-mark
          class="flex flex-col items-center gap-2 will-change-transform"
        >
          <span
            class="grid size-10 place-items-center rounded-lg border border-zinc-200 bg-default transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-zinc-300 group-hover:bg-zinc-50 motion-reduce:transition-none dark:border-zinc-800 dark:group-hover:border-zinc-600 dark:group-hover:bg-zinc-900 sm:size-11"
          >
            <span class="inline-flex text-(--brand) dark:text-(--brand-dark)">
              <UIcon :name="skill.icon" class="size-5" aria-hidden="true" />
            </span>
          </span>

          <span
            class="whitespace-nowrap text-[10px] leading-none text-muted transition-colors group-hover:text-highlighted"
          >
            {{ skill.name }}
          </span>
        </span>
      </li>
    </ul>
  </section>
</template>
