<script setup lang="ts">
import gsap from "gsap";
import { getAchievement } from "#shared/data/achievements";

const route = useRoute();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const requestURL = useRequestURL();

const achievement = computed(() =>
  getAchievement(String(route.params.id), locale.value),
);

if (!achievement.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Achievement not found",
    fatal: true,
  });
}

const categoryLabel = computed(() =>
  achievement.value
    ? t(`Achievements.Categories.${achievement.value.category}`)
    : "",
);

const credentialShort = computed(() => {
  const id = achievement.value?.credentialId;
  if (!id) return "";
  return id.length > 18 ? `${id.slice(0, 8)}…${id.slice(-6)}` : id;
});

const isPreviewOpen = ref(false);

const seoTitle = computed(
  () => achievement.value?.name ?? t("Achievements.Detail.NotFound"),
);

const seoDescription = computed(() => {
  const text = achievement.value?.description ?? "";
  return text.length > 160 ? `${text.slice(0, 157)}…` : text;
});

const seoImage = computed(() => {
  const src = achievement.value?.thumbnail;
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
  key: (route) => `achievement-${route.params.id}`,
  scrollToTop: (to, from) =>
    String(to.name).split("___")[0] !== String(from.name).split("___")[0] ||
    to.params.id !== from.params.id,
});
</script>

<template>
  <div ref="root" class="w-full pb-20">
    <template v-if="achievement">
      <nav
        data-reveal="breadcrumb"
        class="flex flex-wrap items-center gap-2 text-xs"
        :aria-label="t('Achievements.Detail.Breadcrumb')"
      >
        <NuxtLink
          :to="localePath('/achievements')"
          class="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 font-medium text-zinc-600 transition-colors hover:border-primary/30 hover:text-primary dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
        >
          <UIcon name="i-lucide-arrow-left" class="size-3.5" />
          {{ t("Achievements.Detail.Back") }}
        </NuxtLink>

        <span class="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
          /
        </span>

        <NuxtLink
          :to="localePath('/achievements')"
          class="rounded-md px-1.5 py-1 font-medium text-zinc-500 transition-colors hover:text-primary dark:text-zinc-400"
        >
          {{ t("Achievements.Detail.Breadcrumb") }}
        </NuxtLink>

        <span class="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
          /
        </span>

        <span
          class="max-w-[60vw] truncate rounded-md px-1.5 py-1 font-medium text-zinc-700 sm:max-w-xs dark:text-zinc-200"
        >
          {{ achievement.name }}
        </span>
      </nav>

      <div class="mt-6 grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
        <div data-reveal="gallery" class="space-y-3">
          <button
            type="button"
            class="group relative block w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 p-2 text-left transition-colors hover:border-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-4 dark:border-zinc-800 dark:bg-black/30"
            @click="isPreviewOpen = true"
          >
            <NuxtImg
              :src="achievement.thumbnail"
              :alt="
                t('Achievements.Detail.CertificateAlt', {
                  name: achievement.name,
                })
              "
              width="1200"
              height="900"
              sizes="100vw lg:50vw"
              fit="inside"
              format="webp"
              class="max-h-80 w-full rounded-xl object-contain sm:max-h-105"
            />

            <span
              class="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-zinc-900 shadow-sm dark:bg-zinc-900/95 dark:text-white"
            >
              <UIcon name="i-lucide-maximize-2" class="size-3.5" />
              {{ t("Achievements.Detail.Enlarge") }}
            </span>
          </button>
        </div>

        <div data-reveal="info" class="space-y-6">
          <span
            class="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-primary uppercase"
          >
            <UIcon :name="achievement.icon" class="size-3" />
            {{ categoryLabel }}
          </span>

          <h1
            class="flex items-start gap-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl md:text-4xl dark:text-white"
          >
            <UIcon
              name="i-lucide-trophy"
              class="mt-1 size-7 shrink-0 text-primary"
            />
            <span>{{ achievement.name }}</span>
          </h1>

          <p class="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {{ achievement.institute }}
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
                  {{ t("Achievements.Issued") }}
                </span>
                <time
                  :datetime="achievement.issuedISO"
                  class="truncate text-sm font-medium text-zinc-800 dark:text-zinc-200"
                >
                  {{ achievement.issued }}
                </time>
              </div>
            </div>

            <div
              class="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-100 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
              v-if="achievement.credentialId"
            >
              <UIcon
                name="i-lucide-hash"
                class="size-3.5 shrink-0 text-primary"
              />
              <div class="flex min-w-0 flex-col leading-tight">
                <span class="text-[10px] tracking-wide text-zinc-400 uppercase">
                  {{ t("Achievements.Detail.CredentialId") }}
                </span>
                <span
                  class="truncate font-mono text-xs font-medium text-zinc-800 dark:text-zinc-200"
                  :title="achievement.credentialId"
                >
                  {{ credentialShort }}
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
            {{ t("Achievements.Detail.Description") }}
          </h2>
          <p class="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {{ achievement.description }}
          </p>
        </section>

        <section
          class="space-y-3 border-t border-zinc-200 py-6 dark:border-zinc-800"
        >
          <h2 class="text-xs font-bold tracking-wider text-zinc-400 uppercase">
            {{ t("Achievements.Detail.Skills") }}
          </h2>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in achievement.skills"
              :key="skill"
              class="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary"
            >
              {{ skill }}
            </span>
          </div>
        </section>

        <section
          class="space-y-3 border-t border-zinc-200 py-6 dark:border-zinc-800"
        >
          <h2 class="text-xs font-bold tracking-wider text-zinc-400 uppercase">
            {{ t("Achievements.Detail.Topics") }}
          </h2>
          <ul class="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <li
              v-for="topic in achievement.topics"
              :key="topic"
              class="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300"
            >
              <UIcon
                name="i-lucide-book-open"
                class="mt-0.5 size-3.5 shrink-0 text-primary"
              />
              <span>{{ topic }}</span>
            </li>
          </ul>
        </section>

        <section
          class="space-y-3 border-t border-zinc-200 py-6 dark:border-zinc-800"
        >
          <h2 class="text-xs font-bold tracking-wider text-zinc-400 uppercase">
            {{ t("Achievements.Detail.Tools") }}
          </h2>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tool in achievement.tools"
              :key="tool"
              class="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {{ tool }}
            </span>
          </div>
        </section>

        <section
          class="space-y-3 border-t border-zinc-200 py-6 dark:border-zinc-800"
        >
          <h2 class="text-xs font-bold tracking-wider text-zinc-400 uppercase">
            {{ t("Achievements.Detail.Outcomes") }}
          </h2>
          <ul class="grid gap-2.5 lg:grid-cols-2">
            <li
              v-for="outcome in achievement.outcomes"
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

        <div class="flex flex-wrap gap-3">
          <UButton
            v-if="achievement.verifyUrl"
            :to="achievement.verifyUrl"
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            icon="i-lucide-shield-check"
            trailing-icon="i-lucide-external-link"
          >
            {{ t("Achievements.Detail.Verify") }}
          </UButton>

          <UButton
            :to="achievement.link"
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            color="primary"
            variant="outline"
            icon="i-lucide-file-text"
            trailing-icon="i-lucide-external-link"
          >
            {{ t("Achievements.Detail.OpenFile") }}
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
              :src="achievement.thumbnail"
              :alt="
                t('Achievements.Detail.CertificateAlt', {
                  name: achievement.name,
                })
              "
              width="1600"
              height="1200"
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
              :aria-label="t('Achievements.Detail.Close')"
              @click="isPreviewOpen = false"
            />
          </div>
        </template>
      </UModal>
    </template>
  </div>
</template>
