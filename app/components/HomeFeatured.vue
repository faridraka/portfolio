<script setup lang="ts">
import gsap from "gsap";

interface FeaturedNote {
  path: string;
  title: string;
  description: string;
  date: string;
  tag: "devlog" | "blog";
}

defineProps<{ notes: FeaturedNote[] }>();

const { t, locale } = useI18n();
const localePath = useLocalePath();

const dateFormatter = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }),
);

function formatDate(value: string) {
  return dateFormatter.value.format(new Date(value));
}

function tagLabel(tag: string) {
  return tag === "devlog" ? t("Notes.Tags.Devlog") : t("Notes.Tags.Blog");
}

function tagIcon(tag: string) {
  return tag === "devlog" ? "i-lucide-terminal" : "i-lucide-pen-line";
}

const root = useTemplateRef<HTMLElement>("root");
let mm: ReturnType<typeof gsap.matchMedia> | undefined;

onMounted(() => {
  const rootEl = root.value;
  if (!rootEl) return;

  mm = gsap.matchMedia();

  mm.add(
    "(prefers-reduced-motion: no-preference)",
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from('[data-reveal="featured-header"]', {
          autoAlpha: 0,
          y: 16,
          duration: 0.6,
          clearProps: "transform,opacity,visibility",
        })
        .from(
          "[data-featured]",
          {
            autoAlpha: 0,
            y: 24,
            filter: "blur(4px)",
            duration: 0.55,
            stagger: 0.1,
            clearProps: "transform,opacity,visibility,filter",
          },
          "-=0.35",
        );
    },
    rootEl,
  );
});

onBeforeUnmount(() => {
  mm?.revert();
});
</script>

<template>
  <section
    v-if="notes.length"
    ref="root"
    class="space-y-6 py-10"
    :aria-label="t('Home.Featured.Title')"
  >
    <div data-reveal="featured-header">
      <Header
        :title="t('Home.Featured.Title')"
        :description="t('Home.Featured.Description')"
        icon="i-lucide-sparkles"
        size="section"
        :divider="false"
      />
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <NuxtLink
        v-for="(note, index) in notes"
        :key="note.path"
        :to="localePath(note.path)"
        data-featured
        class="group relative flex h-[300px] flex-col justify-end overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-xl shadow-primary/5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:h-[340px] lg:h-[380px] dark:border-white/10"
        :aria-label="note.title"
      >
        <div class="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            class="absolute size-[26rem] rounded-full bg-primary/25 blur-[110px] transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none"
            :class="
              index % 2 === 0 ? '-top-32 -right-24' : 'bottom-[-9rem] left-[-7rem]'
            "
          />
          <div
            class="absolute size-[18rem] rounded-full bg-white/10 blur-[100px] transition-transform duration-700 ease-out group-hover:scale-125 motion-reduce:transition-none"
            :class="
              index % 2 === 0 ? 'bottom-[-6rem] left-[-4rem]' : 'top-[-4rem] right-[-3rem]'
            "
          />

          <div class="featured-grid absolute inset-0" />

          <UIcon
            :name="tagIcon(note.tag)"
            class="absolute top-1/2 -right-8 size-64 -translate-y-1/2 text-white/[0.05] transition-all duration-700 ease-out group-hover:scale-105 group-hover:text-white/[0.09] motion-reduce:transition-none sm:size-72"
          />

          <div
            class="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent"
          />
        </div>

        <div
          class="relative z-20 flex w-full items-end justify-between gap-4 p-5 sm:p-7 lg:p-8"
        >
          <div class="min-w-0 flex-1 space-y-2 sm:space-y-3">
            <div class="flex flex-wrap items-center gap-2.5">
              <span
                class="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/20 px-2.5 py-1 text-[10px] font-bold tracking-widest text-primary-300 uppercase backdrop-blur-md"
              >
                <UIcon :name="tagIcon(note.tag)" class="size-3" />
                {{ tagLabel(note.tag) }}
              </span>

              <time
                :datetime="note.date"
                class="text-[10px] font-medium tracking-widest text-white/45 uppercase"
              >
                {{ formatDate(note.date) }}
              </time>
            </div>

            <h3
              class="line-clamp-2 max-w-xl text-xl leading-tight font-bold text-white sm:text-2xl lg:text-3xl"
            >
              {{ note.title }}
            </h3>

            <p
              class="line-clamp-2 max-w-lg text-xs leading-relaxed text-zinc-300 sm:text-sm"
            >
              {{ note.description }}
            </p>
          </div>

          <span
            class="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary-300 backdrop-blur-md transition-all duration-300 group-hover:bg-primary group-hover:text-white motion-reduce:transition-none sm:size-12 lg:size-14"
            aria-hidden="true"
          >
            <UIcon name="i-lucide-arrow-right" class="size-5 lg:size-6" />
          </span>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.featured-grid {
  background-image: radial-gradient(
    circle at center,
    rgba(255, 255, 255, 0.16) 1px,
    transparent 1px
  );
  background-size: 22px 22px;
  -webkit-mask-image: radial-gradient(ellipse at 70% 30%, black, transparent 72%);
  mask-image: radial-gradient(ellipse at 70% 30%, black, transparent 72%);
}
</style>
