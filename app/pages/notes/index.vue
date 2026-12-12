<script setup lang="ts">
import gsap from "gsap";
import { usePageSeo } from "~/composables/usePageSeo";

const { t, locale } = useI18n();
const localePath = useLocalePath();

usePageSeo("Notes");

const { data: notes } = await useAsyncData("notes", () => {
  let query = queryCollection("notes").order("date", "DESC");

  if (!import.meta.dev) {
    query = query.where("draft", "=", false);
  }

  return query.all();
});

const dateFormatter = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, {
      day: "numeric",
      month: "long",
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
      gsap.from('[data-reveal="header"]', {
        autoAlpha: 0,
        y: 18,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
      });

      gsap.from("[data-note]", {
        autoAlpha: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
      });
    },
    rootEl,
  );
});

onBeforeUnmount(() => {
  mm?.revert();
});

definePageMeta({
  key: "notes",
  scrollToTop: (to, from) =>
    String(to.name).split("___")[0] !== String(from.name).split("___")[0],
});
</script>

<template>
  <div ref="root" class="w-full pb-20">
    <div data-reveal="header">
      <Header
        :title="t('Notes.Title')"
        :description="t('Notes.Description')"
        icon="i-lucide-notebook-pen"
        size="page"
      />
    </div>

    <div
      v-if="!notes?.length"
      class="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 py-20 text-center dark:border-zinc-800 dark:bg-zinc-900/20"
    >
      <div
        class="mb-3 flex size-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-400 dark:bg-zinc-900"
      >
        <UIcon name="i-lucide-notebook-pen" class="size-5" />
      </div>
      <p class="text-sm text-zinc-500 dark:text-zinc-400">
        {{ t("Notes.Empty") }}
      </p>
    </div>

    <div v-else class="mt-8 grid grid-cols-1 gap-3 sm:gap-4">
      <NuxtLink
        v-for="note in notes"
        :key="note.path"
        :to="localePath(note.path)"
        data-note
        class="group relative block overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-zinc-800 dark:bg-[#121212]"
      >
        <article class="flex flex-col gap-3 p-5 sm:p-6">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <time
              :datetime="note.date"
              class="font-medium tracking-wide text-zinc-400"
            >
              {{ formatDate(note.date) }}
            </time>

            <span class="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
              /
            </span>

            <span
              class="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase"
              :class="
                note.tag === 'devlog'
                  ? 'border-primary/20 bg-primary/10 text-primary'
                  : 'border-zinc-200 bg-zinc-100 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
              "
            >
              <UIcon :name="tagIcon(note.tag)" class="size-3" />
              {{ tagLabel(note.tag) }}
            </span>
          </div>

          <h2
            class="text-lg leading-tight font-bold text-zinc-900 transition-colors duration-300 group-hover:text-primary sm:text-xl dark:text-white"
          >
            {{ note.title }}
          </h2>

          <p
            class="line-clamp-2 max-w-3xl text-xs leading-relaxed text-zinc-500 sm:text-sm dark:text-zinc-400"
          >
            {{ note.description }}
          </p>

          <span
            class="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary"
          >
            {{ t("Notes.Read") }}
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </span>
        </article>

        <div
          class="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-transparent via-primary to-transparent opacity-80 transition-all duration-700 group-hover:w-full"
          aria-hidden="true"
        />
      </NuxtLink>
    </div>
  </div>
</template>
