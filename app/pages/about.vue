<script setup lang="ts">
import { getExperiences } from "#shared/data/experiences";
import gsap from "gsap";
import { usePageSeo } from "~/composables/usePageSeo";

const { t, locale } = useI18n();
const localePath = useLocalePath();

const experiences = computed(() => getExperiences(locale.value));

const timelineSection = useTemplateRef<HTMLElement>("timelineSection");
const activeStep = ref(0);

let scrollFrame = 0;

function updateActiveStep() {
  const section = timelineSection.value;
  if (!section) return;

  const items = section.querySelectorAll<HTMLElement>('[data-slot="item"]');
  if (!items.length) return;

  const triggerLine = window.innerHeight * 0.5;
  let nextStep = 0;

  items.forEach((item, index) => {
    if (item.getBoundingClientRect().top <= triggerLine) {
      nextStep = index;
    }
  });

  activeStep.value = nextStep;
}

function scheduleActiveStep() {
  if (scrollFrame) return;

  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    updateActiveStep();
  });
}

const educationMeta = [
  { value: "cakrawala", icon: "i-lucide-graduation-cap" },
  { value: "smkn1", icon: "i-lucide-school" },
] as const;

const education = computed(() =>
  educationMeta.map(({ value, icon }) => ({
    value,
    icon,
    institution: t(`About.Education.Items.${value}.Institution`),
    location: t(`About.Education.Items.${value}.Location`),
    period: t(`About.Education.Items.${value}.Period`),
    degree: t(`About.Education.Items.${value}.Degree`),
    result: t(`About.Education.Items.${value}.Result`),
  })),
);

usePageSeo("About");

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
        .from('[data-reveal="hero"]', {
          autoAlpha: 0,
          y: 18,
          duration: 0.7,
        })
        .from(
          '[data-reveal="portrait"]',
          { autoAlpha: 0, y: 26, duration: 0.8 },
          "-=0.5",
        )
        .from(
          '[data-reveal="section"]',
          { autoAlpha: 0, y: 24, duration: 0.7, stagger: 0.12 },
          "-=0.35",
        );
    },
    rootEl,
  );
});

onBeforeUnmount(() => {
  mm?.revert();
});

onMounted(() => {
  updateActiveStep();
  window.addEventListener("scroll", scheduleActiveStep, { passive: true });
  window.addEventListener("resize", scheduleActiveStep);
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", scheduleActiveStep);
  window.removeEventListener("resize", scheduleActiveStep);
  if (scrollFrame) cancelAnimationFrame(scrollFrame);
});

definePageMeta({
  key: "about",
  scrollToTop: (to, from) =>
    String(to.name).split("___")[0] !== String(from.name).split("___")[0],
});
</script>

<template>
  <div ref="root" class="w-full pb-20">
    <Header
      :title="t('About.Title')"
      :description="t('About.Description')"
      icon="i-lucide-user"
      size="page"
    />
    <section
      class="mt-8 flex flex-col items-center text-center sm:mt-10"
      :aria-label="t('About.IntroLabel')"
    >
      <div data-reveal="portrait" class="w-full max-w-56 p-2 sm:max-w-64">
        <div class="relative isolate">
          <div
            class="absolute -inset-2 -z-10 rounded-[1.4rem] border border-primary/25"
            aria-hidden="true"
          ></div>

          <div
            class="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-900 dark:border-zinc-800"
          >
            <NuxtImg
              src="/profile-placeholder.svg"
              :alt="t('About.PortraitAlt')"
              width="800"
              height="1000"
              loading="eager"
              class="aspect-4/5 w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div data-reveal="hero" class="mt-8 flex min-w-0 flex-col items-center">
        <h2
          class="text-2xl font-bold tracking-tight text-highlighted sm:text-3xl"
        >
          Farid Raka Pratama
        </h2>

        <p
          class="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted sm:text-base"
        >
          <span>{{ t("About.Role") }}</span>
          <span
            class="hidden text-zinc-300 sm:inline dark:text-zinc-700"
            aria-hidden="true"
            >|</span
          >
          <span>{{ t("About.RoleExtra") }}</span>
        </p>

        <span
          class="mt-3 inline-flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400"
        >
          <UIcon name="i-lucide-map-pin" class="size-4 shrink-0 text-primary" />
          {{ t("About.Location") }}
        </span>

        <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
          <UButton
            size="lg"
            color="primary"
            icon="i-lucide-download"
            href="/cv/Farid-Raka-Pratama-Cv.pdf"
            download
          >
            {{ t("About.DownloadCv") }}
          </UButton>
          <UButton
            size="lg"
            color="neutral"
            variant="outline"
            icon="i-lucide-send"
            :to="localePath('/contact')"
          >
            {{ t("About.Contact") }}
          </UButton>
        </div>
      </div>
    </section>

    <section
      data-reveal="section"
      class="mt-14 sm:mt-16"
      :aria-label="t('About.Background.Title')"
    >
      <Header
        :title="t('About.Background.Title')"
        :description="t('About.Background.Description')"
        icon="i-lucide-book-open"
        size="section"
      />

      <div
        class="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/40"
      >
        <div
          class="max-w-4xl space-y-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400"
        >
          <p>
            {{ t("About.Background.P1") }}
          </p>
          <p>
            {{ t("About.Background.P2") }}
          </p>
        </div>
      </div>
    </section>

    <section
      ref="timelineSection"
      data-reveal="section"
      class="mt-14 sm:mt-16"
      :aria-label="t('About.Work.Title')"
    >
      <Header
        :title="t('About.Work.Title')"
        :description="t('About.Work.Description')"
        icon="i-lucide-briefcase"
        size="section"
      />

      <UTimeline
        v-model="activeStep"
        :items="experiences"
        size="lg"
        class="mt-7"
        :ui="{
          root: 'gap-0',
          item: 'gap-4',
          container: 'pt-0.5',
          wrapper: 'pb-9 max-w-4xl',
          separator:
            'w-px bg-zinc-200 transition-colors duration-300 motion-reduce:transition-none dark:bg-zinc-800',
          indicator:
            'ring-1 ring-zinc-200 shadow-sm transition-colors duration-300 motion-reduce:transition-none dark:ring-zinc-700',
        }"
      >
        <template #date="{ item }">
          <span
            class="inline-flex items-center gap-1.5 text-xs font-medium text-muted"
          >
            <UIcon name="i-lucide-calendar" class="size-3.5 text-primary" />
            {{ item.period }}
          </span>
        </template>

        <template #title="{ item }">
          <div class="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 class="text-sm font-semibold text-highlighted sm:text-base">
              {{ item.role }}
            </h3>
            <span
              class="rounded-full border border-zinc-200 px-2 py-0.5 text-[10px] font-medium text-muted dark:border-zinc-700"
            >
              {{ item.type }}
            </span>
          </div>
          <p
            class="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            {{ item.company }}
          </p>
        </template>

        <template #description="{ item }">
          <span
            class="mt-1 inline-flex items-center gap-1.5 text-xs text-muted"
          >
            <UIcon name="i-lucide-map-pin" class="size-3.5" />
            {{ item.location }}
          </span>

          <ul class="mt-3 space-y-2.5">
            <li
              v-for="point in item.points"
              :key="point.label"
              class="flex gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
            >
              <span
                class="mt-2 size-1.5 shrink-0 rounded-full bg-primary/60"
                aria-hidden="true"
              ></span>
              <p>
                <strong class="font-semibold text-zinc-800 dark:text-zinc-200">
                  {{ point.label }}:
                </strong>
                {{ point.text }}
              </p>
            </li>
          </ul>
        </template>
      </UTimeline>
    </section>

    <section
      data-reveal="section"
      class="mt-14 sm:mt-16"
      :aria-label="t('About.Education.Title')"
    >
      <Header
        :title="t('About.Education.Title')"
        :description="t('About.Education.Description')"
        icon="i-lucide-graduation-cap"
        size="section"
      />

      <UAccordion
        :items="education"
        type="multiple"
        :default-value="['cakrawala']"
        class="mt-7"
        :ui="{
          root: 'overflow-hidden rounded-2xl border border-zinc-200 bg-white px-5 dark:border-zinc-800 dark:bg-zinc-900/40 sm:px-6',
          item: 'border-b border-zinc-100 last:border-b-0 dark:border-zinc-800',
          trigger: 'gap-3 py-4 sm:py-5',
          label: 'flex-1 min-w-0',
          content: 'pb-0',
        }"
      >
        <template #leading="{ item }">
          <span
            class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
          >
            <UIcon :name="item.icon" class="size-4.5" />
          </span>
        </template>

        <template #default="{ item }">
          <span
            class="flex w-full flex-col gap-1 pr-2 sm:flex-row sm:items-center sm:justify-between"
          >
            <span class="flex flex-col">
              <span class="text-sm font-semibold text-highlighted sm:text-base">
                {{ item.institution }}
              </span>
              <span class="text-xs text-muted">{{ item.location }}</span>
            </span>
            <span class="text-xs text-muted sm:text-right">
              {{ item.period }}
            </span>
          </span>
        </template>

        <template #content="{ item }">
          <div class="pb-5 sm:ml-12">
            <div class="grid gap-3 sm:grid-cols-2">
              <div
                class="rounded-xl border border-zinc-100 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <p class="text-xs text-muted">
                  {{ t("About.Education.Degree") }}
                </p>
                <p class="mt-0.5 text-sm font-medium text-highlighted">
                  {{ item.degree }}
                </p>
              </div>
              <div
                class="rounded-xl border border-zinc-100 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <p class="text-xs text-muted">
                  {{ t("About.Education.Result") }}
                </p>
                <p class="mt-0.5 text-sm font-medium text-highlighted">
                  {{ item.result }}
                </p>
              </div>
            </div>
          </div>
        </template>
      </UAccordion>
    </section>
  </div>
</template>
