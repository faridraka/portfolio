<script setup lang="ts">
import gsap from "gsap";

const { t, tm, rt } = useI18n();
const localePath = useLocalePath();

interface Service {
  id: string;
  title: string;
  desc: string;
  icon: string;
  features: string[];
}

const serviceMeta = [
  { id: "devops", icon: "i-lucide-infinity" },
  { id: "fullstack", icon: "i-lucide-layers" },
  { id: "ml", icon: "i-lucide-brain-circuit" },
] as const;

const services = computed<Service[]>(() =>
  serviceMeta.map(({ id, icon }) => ({
    id,
    icon,
    title: t(`Services.Items.${id}.Title`),
    desc: t(`Services.Items.${id}.Desc`),
    features: (tm(`Services.Items.${id}.Features`) as any[]).map((f) => rt(f)),
  })),
);

useSeoMeta({
  title: () => t("Services.Seo.Title"),
  description: () => t("Services.Seo.Description"),
  ogTitle: () => t("Services.Seo.Title"),
  ogDescription: () => t("Services.Seo.Description"),
});

const root = useTemplateRef<HTMLElement>("root");
let mm: ReturnType<typeof gsap.matchMedia> | undefined;

onMounted(() => {
  const rootEl = root.value;
  if (!rootEl) return;

  mm = gsap.matchMedia();

  mm.add(
    "(prefers-reduced-motion: no-preference)",
    () => {
      const cleanups: Array<() => void> = [];

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from('[data-reveal="header"]', { autoAlpha: 0, y: 18, duration: 0.7 })
        .from(
          "[data-service]",
          { autoAlpha: 0, y: 30, duration: 0.6, stagger: 0.1 },
          "-=0.4",
        );

      gsap.utils
        .toArray<HTMLElement>("[data-service]", rootEl)
        .forEach((card) => {
          const icon = card.querySelector<HTMLElement>(".service-icon");
          const arrow = card.querySelector<HTMLElement>(".service-arrow");
          const line = card.querySelector<HTMLElement>(".service-line");
          const shine = card.querySelector<HTMLElement>(".service-shine");

          const hover = gsap.timeline({
            paused: true,
            defaults: { duration: 0.35, ease: "power2.out" },
          });

          if (icon) hover.to(icon, { scale: 1.1 }, 0);
          if (arrow) hover.to(arrow, { x: 4 }, 0);
          if (line) hover.to(line, { scaleX: 1, duration: 0.7 }, 0);

          let sweep: ReturnType<typeof gsap.timeline> | undefined;
          if (shine) gsap.set(shine, { autoAlpha: 0, skewX: -15 }); // Contact: -12

          const playShine = () => {
            if (!shine) return;
            gsap.fromTo(
              shine,
              { x: -shine.offsetWidth * 1.5, autoAlpha: 1 },
              {
                x: card.offsetWidth + shine.offsetWidth,
                autoAlpha: 1,
                duration: 0.8, // Contact: 1
                ease: "power2.inOut",
                overwrite: true,
                onComplete: () => {
                  gsap.set(shine, { autoAlpha: 0 });
                },
              },
            );
          };

          const enter = () => {
            hover.play();
            playShine();
          };
          const leave = () => hover.reverse();

          card.addEventListener("mouseenter", enter);
          card.addEventListener("mouseleave", leave);
          card.addEventListener("focusin", enter);
          card.addEventListener("focusout", leave);

          cleanups.push(() => {
            card.removeEventListener("mouseenter", enter);
            card.removeEventListener("mouseleave", leave);
            card.removeEventListener("focusin", enter);
            card.removeEventListener("focusout", leave);
            hover.kill();
            if (shine) gsap.killTweensOf(shine);
          });
        });

      return () => cleanups.forEach((fn) => fn());
    },
    rootEl,
  );
});

onBeforeUnmount(() => {
  mm?.revert();
});

definePageMeta({ key: "services" });
</script>

<template>
  <div ref="root" class="w-full space-y-8 pt-4 pb-20">
    <div data-reveal="header">
      <Header
        :title="t('Services.Title')"
        :description="t('Services.Description')"
        icon="i-lucide-server"
        size="page"
      >
        <template #actions>
          <UButton
            size="xl"
            color="primary"
            trailing-icon="i-lucide-arrow-right"
            :to="localePath('/contact')"
          >
            {{ t("Services.Cta") }}
          </UButton>
        </template>
      </Header>
    </div>

    <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      <CardSpotlight
        v-for="service in services"
        :key="service.id"
        :color="'rgba(237, 33, 0, 0.07)'"
        :size="300"
        data-service
        class="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white p-6 transition-colors duration-300 group-hover:border-primary/30 dark:border-zinc-800 dark:bg-zinc-900/40"
      >
        <div
          class="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-xl"
          aria-hidden="true"
        >
          <div class="service-shine absolute top-0 left-0 h-full w-[60%]"></div>
        </div>

        <div class="relative z-20 flex h-full flex-col">
          <div
            class="service-icon mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/15"
          >
            <UIcon :name="service.icon" class="size-5.5" />
          </div>

          <h3
            class="service-title mb-2 text-lg font-bold text-zinc-900 transition-colors duration-300 group-hover:text-primary dark:text-white dark:group-hover:text-primary-400"
          >
            {{ service.title }}
          </h3>
          <p
            class="mb-5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400"
          >
            {{ service.desc }}
          </p>

          <ul class="mt-auto space-y-2.5">
            <li
              v-for="feature in service.features"
              :key="feature"
              class="flex items-center gap-2.5"
            >
              <span
                class="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/10"
              >
                <UIcon
                  name="i-lucide-circle-check"
                  class="size-3 text-primary"
                />
              </span>
              <span
                class="text-xs font-medium text-zinc-600 dark:text-zinc-300"
              >
                {{ feature }}
              </span>
            </li>
          </ul>

          <div class="mt-5 border-t border-zinc-100 pt-5 dark:border-zinc-800">
            <NuxtLink
              :to="localePath('/contact')"
              class="service-more inline-flex items-center gap-1.5 rounded text-xs font-semibold text-zinc-400 transition-colors duration-300 group-hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:group-hover:text-primary-400"
            >
              {{ t("Services.LearnMore") }}
              <UIcon name="i-lucide-arrow-right" class="service-arrow size-3" />
            </NuxtLink>
          </div>
        </div>

        <div
          class="service-line absolute bottom-0 left-0 z-20 h-0.5 w-full origin-center scale-x-0 bg-linear-to-r from-transparent via-primary to-transparent opacity-80"
          aria-hidden="true"
        ></div>
      </CardSpotlight>
    </div>
  </div>
</template>

<style scoped>
.service-shine {
  background: linear-gradient(
    105deg,
    transparent 30%,
    rgba(255, 255, 255, 0.06) 45%,
    color-mix(in oklab, var(--ui-primary) 16%, transparent) 50%,
    rgba(255, 255, 255, 0.06) 55%,
    transparent 70%
  );
}
</style>
