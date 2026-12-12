<script setup lang="ts">
import gsap from "gsap";
import { getProject, type ProjectImage } from "#shared/data/projects";

const route = useRoute();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const requestURL = useRequestURL();

const project = computed(() =>
  getProject(String(route.params.id), locale.value),
);

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Project not found",
    fatal: true,
  });
}

const roleLabel = computed(() =>
  project.value ? t(`Projects.Roles.${project.value.role}`) : "",
);

const isPreviewOpen = ref(false);
const previewImage = ref<ProjectImage | null>(null);

function openPreview(image: ProjectImage) {
  previewImage.value = image;
  isPreviewOpen.value = true;
}

const seoTitle = computed(
  () => project.value?.title ?? t("Projects.Detail.NotFound"),
);

const seoDescription = computed(() => {
  const text = project.value?.shortDescription ?? "";
  return text.length > 160 ? `${text.slice(0, 157)}…` : text;
});

const seoImage = computed(() => {
  const src = project.value?.images[0]?.src;
  if (!src) return undefined;
  return src.startsWith("http") ? src : new URL(src, requestURL.origin).href;
});

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: () => `${seoTitle.value} | ${SITE_NAME}`,
  ogDescription: seoDescription,
  ogType: "article",
  ogImage: seoImage,
  twitterTitle: () => `${seoTitle.value} | ${SITE_NAME}`,
  twitterDescription: seoDescription,
  twitterImage: seoImage,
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
          '[data-reveal="gallery"]',
          { autoAlpha: 0, y: 24, duration: 0.7 },
          "-=0.25",
        )
        .from(
          '[data-reveal="info"] > *',
          { autoAlpha: 0, y: 16, duration: 0.55, stagger: 0.06 },
          "-=0.45",
        )
        .from(
          '[data-reveal="details"] > *',
          { autoAlpha: 0, y: 16, duration: 0.55, stagger: 0.05 },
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
  key: (route) => `project-${route.params.id}`,
  scrollToTop: (to, from) =>
    String(to.name).split("___")[0] !== String(from.name).split("___")[0] ||
    to.params.id !== from.params.id,
});
</script>

<template>
  <div ref="root" class="w-full pb-20">
    <template v-if="project">
      <nav
        data-reveal="breadcrumb"
        class="flex flex-wrap items-center gap-2 text-xs"
        :aria-label="t('Projects.Detail.Breadcrumb')"
      >
        <NuxtLink
          :to="localePath('/projects')"
          class="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 font-medium text-zinc-600 transition-colors hover:border-primary/30 hover:text-primary dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
        >
          <UIcon name="i-lucide-arrow-left" class="size-3.5" />
          {{ t("Projects.Detail.Back") }}
        </NuxtLink>

        <span class="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
          /
        </span>

        <NuxtLink
          :to="localePath('/projects')"
          class="rounded-md px-1.5 py-1 font-medium text-zinc-500 transition-colors hover:text-primary dark:text-zinc-400"
        >
          {{ t("Projects.Detail.Breadcrumb") }}
        </NuxtLink>

        <span class="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
          /
        </span>

        <span
          class="max-w-[60vw] truncate rounded-md px-1.5 py-1 font-medium text-zinc-700 sm:max-w-xs dark:text-zinc-200"
        >
          {{ project.title }}
        </span>
      </nav>

      <div class="mt-6 grid gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12">
        <div data-reveal="gallery" class="space-y-3">
          <div class="px-0 sm:px-12">
            <UCarousel
              :items="project.images"
              arrows
              dots
              loop
              :aria-label="t('Projects.Detail.Gallery')"
              class="pb-8"
              :prev="{ color: 'neutral', variant: 'solid', size: 'sm' }"
              :next="{ color: 'neutral', variant: 'solid', size: 'sm' }"
            >
              <template #default="{ item, index }">
                <button
                  type="button"
                  class="group relative block w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 text-left transition-colors hover:border-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:border-zinc-800 dark:bg-black/30"
                  @click="openPreview(item)"
                >
                  <NuxtImg
                    :src="item.src"
                    :alt="
                      t('Projects.Detail.ImageAlt', {
                        name: project.title,
                        index: index + 1,
                      })
                    "
                    width="1600"
                    height="900"
                    sizes="100vw sm:50vw lg:25vw"
                    format="webp"
                    loading="lazy"
                    decoding="async"
                    class="aspect-video w-full object-cover"
                  />

                  <span
                    class="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-zinc-900 shadow-sm dark:bg-zinc-900/95 dark:text-white"
                  >
                    <UIcon name="i-lucide-maximize-2" class="size-3.5" />
                    {{ t("Projects.Detail.Enlarge") }}
                  </span>
                </button>
              </template>
            </UCarousel>
          </div>
        </div>

        <div data-reveal="info" class="space-y-6">
          <h1
            class="flex items-start gap-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl md:text-4xl dark:text-white"
          >
            <UIcon
              :name="project.icon"
              class="mt-1 size-7 shrink-0 text-primary"
            />
            <span>{{ project.title }}</span>
          </h1>

          <p class="text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
            {{ project.shortDescription }}
          </p>

          <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div
              class="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-100 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <UIcon
                name="i-lucide-calendar"
                class="size-3.5 shrink-0 text-primary"
              />
              <div class="flex min-w-0 flex-col leading-tight">
                <span class="text-[10px] tracking-wide text-zinc-400 uppercase">
                  {{ t("Projects.Year") }}
                </span>
                <time
                  :datetime="project.year"
                  class="truncate text-sm font-medium text-zinc-800 dark:text-zinc-200"
                >
                  {{ project.year }}
                </time>
              </div>
            </div>

            <div
              class="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-100 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <UIcon
                name="i-lucide-user-round-cog"
                class="size-3.5 shrink-0 text-primary"
              />
              <div class="flex min-w-0 flex-col leading-tight">
                <span class="text-[10px] tracking-wide text-zinc-400 uppercase">
                  {{ t("Projects.Role") }}
                </span>
                <span
                  class="truncate text-sm font-medium text-zinc-800 dark:text-zinc-200"
                >
                  {{ roleLabel }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        data-reveal="details"
        class="mt-10 border-t border-zinc-200 dark:border-zinc-800"
      >
        <section class="space-y-3 py-6">
          <h2 class="text-xs font-bold tracking-wider text-zinc-400 uppercase">
            {{ t("Projects.Detail.Overview") }}
          </h2>
          <p class="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {{ project.overview }}
          </p>
        </section>

        <section
          class="space-y-3 border-t border-zinc-200 py-6 dark:border-zinc-800"
        >
          <h2 class="text-xs font-bold tracking-wider text-zinc-400 uppercase">
            {{ t("Projects.Detail.TechStack") }}
          </h2>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tech in project.techStack"
              :key="tech"
              class="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {{ tech }}
            </span>
          </div>
        </section>

        <section
          class="space-y-3 border-t border-zinc-200 py-6 dark:border-zinc-800"
        >
          <h2 class="text-xs font-bold tracking-wider text-zinc-400 uppercase">
            {{ t("Projects.Detail.WhatIDid") }}
          </h2>
          <ul class="grid gap-2.5 lg:grid-cols-2">
            <li
              v-for="item in project.whatIDid"
              :key="item"
              class="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
            >
              <span
                class="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/10"
              >
                <UIcon name="i-lucide-hammer" class="size-3 text-primary" />
              </span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </section>

        <section
          class="space-y-3 border-t border-zinc-200 py-6 dark:border-zinc-800"
        >
          <h2 class="text-xs font-bold tracking-wider text-zinc-400 uppercase">
            {{ t("Projects.Detail.Outcomes") }}
          </h2>
          <ul class="grid gap-2.5 lg:grid-cols-2">
            <li
              v-for="outcome in project.outcomes"
              :key="outcome"
              class="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
            >
              <span
                class="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/10"
              >
                <UIcon name="i-lucide-check" class="size-3 text-primary" />
              </span>
              <span>{{ outcome }}</span>
            </li>
          </ul>
        </section>

        <div
          v-if="project.repoUrl || project.liveUrl"
          class="flex flex-wrap gap-3"
        >
          <UButton
            v-if="project.repoUrl"
            :to="project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            icon="i-lucide-github"
            trailing-icon="i-lucide-external-link"
          >
            {{ t("Projects.Detail.ViewRepo") }}
          </UButton>

          <UButton
            v-if="project.liveUrl"
            :to="project.liveUrl"
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            color="primary"
            variant="outline"
            icon="i-lucide-globe"
            trailing-icon="i-lucide-external-link"
          >
            {{ t("Projects.Detail.ViewLive") }}
          </UButton>
        </div>
      </div>

      <UModal
        v-model:open="isPreviewOpen"
        :close="false"
        :ui="{
          content: 'max-w-5xl bg-transparent ring-0 shadow-none',
          body: 'p-0',
        }"
      >
        <template #body>
          <div class="relative">
            <NuxtImg
              v-if="previewImage"
              :src="previewImage.src"
              :alt="previewImage.alt"
              width="1600"
              height="900"
              fit="inside"
              densities="x1"
              format="webp"
              class="max-h-[85vh] w-full rounded-xl object-contain"
            />
            <UButton
              icon="i-lucide-x"
              color="neutral"
              variant="solid"
              class="absolute top-3 right-3"
              :aria-label="t('Projects.Detail.Close')"
              @click="isPreviewOpen = false"
            />
          </div>
        </template>
      </UModal>
    </template>
  </div>
</template>
