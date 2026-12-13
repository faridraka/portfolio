<script setup lang="ts">
import gsap from "gsap";

const route = useRoute();
const { t, locale } = useI18n();
const localePath = useLocalePath();

const slug = String(route.params.slug);

const { data: note } = await useAsyncData(`note-${slug}`, () => {
  let query = queryCollection("notes").path(`/notes/${slug}`);

  if (!import.meta.dev) {
    query = query.where("draft", "=", false);
  }

  return query.first();
});

if (!note.value || (!import.meta.dev && note.value.draft)) {
  throw createError({
    statusCode: 404,
    statusMessage: "Note not found",
    fatal: true,
  });
}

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

useSeoMeta({
  title: () => note.value?.title,
  description: () => note.value?.description,
  ogTitle: () =>
    note.value ? `${note.value.title} | ${SITE_NAME}` : SITE_NAME,
  ogDescription: () => note.value?.description,
  ogType: "article",
  twitterTitle: () =>
    note.value ? `${note.value.title} | ${SITE_NAME}` : SITE_NAME,
  twitterDescription: () => note.value?.description,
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
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from('[data-reveal="breadcrumb"]', {
          autoAlpha: 0,
          y: 10,
          duration: 0.5,
        })
        .from(
          '[data-reveal="header"]',
          { autoAlpha: 0, y: 20, duration: 0.7 },
          "-=0.25",
        )
        .from(
          '[data-reveal="content"]',
          { autoAlpha: 0, y: 24, duration: 0.7 },
          "-=0.35",
        );
    },
    rootEl,
  );
});

onBeforeUnmount(() => {
  mm?.revert();
});

definePageMeta({
  key: (route) => `note-${route.params.slug}`,
  scrollToTop: (to, from) =>
    String(to.name).split("___")[0] !== String(from.name).split("___")[0] ||
    to.params.slug !== from.params.slug,
});
</script>

<template>
  <div ref="root" class="w-full pb-20">
    <nav
      data-reveal="breadcrumb"
      class="flex flex-wrap items-center gap-2 text-xs"
      :aria-label="t('Notes.Breadcrumb')"
    >
      <NuxtLink
        :to="localePath('/notes')"
        class="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 font-medium text-zinc-600 transition-colors hover:border-primary/30 hover:text-primary dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
      >
        <UIcon name="i-lucide-arrow-left" class="size-3.5" />
        {{ t("Notes.Back") }}
      </NuxtLink>

      <span class="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
        /
      </span>

      <NuxtLink
        :to="localePath('/notes')"
        class="rounded-md px-1.5 py-1 font-medium text-zinc-500 transition-colors hover:text-primary dark:text-zinc-400"
      >
        {{ t("Notes.Breadcrumb") }}
      </NuxtLink>

      <span class="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
        /
      </span>

      <span
        class="max-w-[60vw] truncate rounded-md px-1.5 py-1 font-medium text-zinc-700 sm:max-w-xs dark:text-zinc-200"
      >
        {{ note?.title }}
      </span>
    </nav>

    <template v-if="note">
      <header
        data-reveal="header"
        class="mx-auto mt-6 max-w-3xl border-b border-zinc-200 pb-6 dark:border-zinc-800"
      >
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
            {{ tagLabel(note.tag) }}
          </span>
        </div>

        <h1
          class="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white"
        >
          {{ note.title }}
        </h1>

        <p
          class="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300"
        >
          {{ note.description }}
        </p>
      </header>

      <div lang="en" data-reveal="content" class="note-prose mx-auto mt-8 max-w-3xl">
        <ContentRenderer :value="note" prose />
      </div>
    </template>
  </div>
</template>

<style>
.note-prose {
  font-size: 0.9375rem;
  line-height: 1.8;
  color: #3f3f46;
}

.dark .note-prose {
  color: #d4d4d8;
}

.note-prose h2,
.note-prose h3 {
  scroll-margin-top: 5rem;
  letter-spacing: -0.01em;
}

.note-prose h2 {
  margin: 2.25rem 0 0.75rem;
  font-size: 1.375rem;
  font-weight: 700;
  line-height: 1.35;
}

.note-prose h3 {
  margin: 1.75rem 0 0.5rem;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.4;
}

.note-prose h2:first-child,
.note-prose h3:first-child {
  margin-top: 0;
}

.note-prose p {
  margin: 1.1rem 0;
}

.note-prose p a,
.note-prose li a,
.note-prose td a,
.note-prose blockquote a {
  color: var(--ui-primary);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--ui-primary) 35%, transparent);
  text-underline-offset: 3px;
  transition: text-decoration-color 0.2s ease;
}

.note-prose p a:hover,
.note-prose li a:hover,
.note-prose td a:hover,
.note-prose blockquote a:hover {
  text-decoration-color: var(--ui-primary);
}

.note-prose strong {
  font-weight: 700;
  color: #18181b;
}

.dark .note-prose strong {
  color: #fafafa;
}

.note-prose ul,
.note-prose ol {
  margin: 1.1rem 0;
  padding-left: 1.35rem;
}

.note-prose ul {
  list-style: disc;
}

.note-prose ol {
  list-style: decimal;
}

.note-prose li {
  margin: 0.4rem 0;
  padding-left: 0.25rem;
}

.note-prose li::marker {
  color: #a1a1aa;
}

.note-prose blockquote {
  margin: 1.5rem 0;
  border-left: 3px solid var(--ui-primary);
  border-radius: 0 0.5rem 0.5rem 0;
  background: #fafafa;
  padding: 0.75rem 1rem;
  color: #52525b;
}

.note-prose blockquote p {
  margin: 0;
}

.dark .note-prose blockquote {
  background: #18181b;
  color: #a1a1aa;
}

.note-prose :not(pre) > code {
  border: 1px solid #e4e4e7;
  border-radius: 0.35rem;
  background: #f4f4f5;
  padding: 0.15rem 0.35rem;
  font-size: 0.875em;
  color: #3f3f46;
}

.dark .note-prose :not(pre) > code {
  border-color: #3f3f46;
  background: #27272a;
  color: #e4e4e7;
}

.note-prose pre {
  margin: 1.5rem 0;
  overflow-x: auto;
  border: 1px solid #e4e4e7;
  border-radius: 0.75rem;
  padding: 1rem 1.25rem;
  font-size: 0.8125rem;
  line-height: 1.7;
}

.dark .note-prose pre {
  border-color: #27272a;
}

.note-prose pre code {
  border: 0;
  background: transparent;
  padding: 0;
  font-size: inherit;
  color: inherit;
}

.note-prose table {
  display: block;
  width: 100%;
  margin: 1.5rem 0;
  overflow-x: auto;
  border-collapse: collapse;
  font-size: 0.875rem;
}

.note-prose th,
.note-prose td {
  border: 1px solid #e4e4e7;
  padding: 0.5rem 0.75rem;
  text-align: left;
}

.note-prose th {
  background: #fafafa;
  font-weight: 600;
  color: #18181b;
}

.dark .note-prose th,
.dark .note-prose td {
  border-color: #27272a;
}

.dark .note-prose th {
  background: #18181b;
  color: #fafafa;
}

.note-prose hr {
  margin: 2rem 0;
  border: 0;
  border-top: 1px solid #e4e4e7;
}

.dark .note-prose hr {
  border-top-color: #27272a;
}

.note-prose img {
  margin: 1.5rem 0;
  border-radius: 0.75rem;
  border: 1px solid #e4e4e7;
}

.dark .note-prose img {
  border-color: #27272a;
}
</style>
