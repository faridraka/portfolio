<script setup lang="ts">
import gsap from "gsap";
import { getAchievements } from "#shared/data/achievements";
import { getProjects } from "#shared/data/projects";
import type { DashboardSummary } from "#shared/types/dashboard";

const { t, locale } = useI18n();
const localePath = useLocalePath();

const projects = computed(() => getProjects(locale.value));
const projectThumbs = computed(() => projects.value.slice(0, 4));

const achievements = computed(() => getAchievements(locale.value));
const achievementThumbs = computed(() => achievements.value.slice(0, 3));

const serviceMeta = [
  { id: "devops", icon: "i-lucide-infinity" },
  { id: "fullstack", icon: "i-lucide-layers" },
  { id: "ml", icon: "i-lucide-brain-circuit" },
] as const;

const services = computed(() =>
  serviceMeta.map(({ id, icon }) => ({
    id,
    icon,
    title: t(`Services.Items.${id}.Title`),
    description: t(`Services.Items.${id}.Desc`),
  })),
);

// Duplicated so the vertical credits roll loops seamlessly.
const serviceLoop = computed(() => [...services.value, ...services.value]);

const contactMeta = [
  { id: "Hello", icon: "i-lucide-hand" },
  { id: "Inquiry", icon: "i-lucide-briefcase" },
  { id: "Collab", icon: "i-lucide-users" },
  { id: "Email", icon: "i-lucide-send" },
] as const;

const contactItems = computed(() =>
  contactMeta.map(({ id, icon }) => ({
    id,
    icon,
    title: t(`Home.Bento.Contact.Items.${id}.Title`),
    description: t(`Home.Bento.Contact.Items.${id}.Desc`),
  })),
);

const contactLoop = computed(() => [...contactItems.value, ...contactItems.value]);

// Client-only so the home page can still be rendered statically.
const { data: summary, status: summaryStatus } = useLazyFetch<DashboardSummary>(
  "/api/dashboard/summary",
  {
    query: { days: 30 },
    key: "home-dashboard-summary",
    server: false,
  },
);

const numberFormatter = computed(
  () => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 0 }),
);

function formatNumber(value: number) {
  return numberFormatter.value.format(value);
}

function hideBrokenImage(event: Event | string) {
  const image =
    typeof event === "string"
      ? null
      : (event.currentTarget as HTMLImageElement | null);
  if (image) image.style.display = "none";
}

const totalViews = computed(() => summary.value?.totals.views ?? 0);

// "idle" covers SSR and hydration, before the client-only request starts.
const summaryLoading = computed(
  () => summaryStatus.value === "idle" || summaryStatus.value === "pending",
);

const dashboardStats = computed(() => [
  {
    label: t("Home.Bento.Dashboard.Stats.Views"),
    value: formatNumber(totalViews.value),
    icon: "i-lucide-eye",
    loading: summaryLoading.value,
  },
  {
    label: t("Home.Bento.Dashboard.Stats.Projects"),
    value: formatNumber(projects.value.length),
    icon: "i-lucide-code-2",
  },
  {
    label: t("Home.Bento.Dashboard.Stats.Achievements"),
    value: formatNumber(achievements.value.length),
    icon: "i-lucide-award",
  },
]);

const fallbackBars = [40, 65, 30, 80, 55, 70, 45, 90, 35, 60];

const chartBars = computed(() => {
  const daily = summary.value?.daily.slice(-10) ?? [];
  const max = Math.max(...daily.map((point) => point.views), 0);

  if (max <= 0) return fallbackBars;

  const bars = daily.map((point) =>
    Math.max(10, Math.round((point.views / max) * 100)),
  );

  // Keep a 10-bar equalizer even when the range has fewer data points.
  return [...fallbackBars.slice(0, 10 - bars.length), ...bars];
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
        .from('[data-reveal="bento-header"]', {
          autoAlpha: 0,
          y: 16,
          duration: 0.6,
          clearProps: "transform,opacity,visibility",
        })
        .from(
          "[data-bento]",
          {
            autoAlpha: 0,
            y: 24,
            filter: "blur(4px)",
            duration: 0.55,
            stagger: 0.08,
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
  <section ref="root" class="space-y-6" :aria-label="t('Home.Explore.Title')">
    <div data-reveal="bento-header">
      <Header
        :title="t('Home.Explore.Title')"
        :description="t('Home.Explore.Description')"
        icon="i-lucide-layout-grid"
        size="section"
        :divider="false"
      />
    </div>

    <div
      class="grid grid-cols-1 gap-4 auto-rows-[190px] sm:auto-rows-[200px] md:grid-cols-3"
    >
      <!-- ── PROJECTS ── -->
      <BentoCard
        data-bento
        :to="localePath('/projects')"
        :label="t('Home.Bento.Projects.More')"
        class="md:col-span-2"
      >
        <div class="flex h-full flex-col p-5 sm:p-7">
          <div class="relative z-20">
            <div class="flex items-center gap-2.5">
              <span
                class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10"
              >
                <UIcon name="i-lucide-briefcase" class="size-5 text-primary" />
              </span>
              <div class="min-w-0">
                <h3
                  class="truncate text-base font-bold text-highlighted transition-colors duration-300 group-hover:text-primary"
                >
                  {{ t("Home.Bento.Projects.Title") }}
                </h3>
                <p class="truncate text-[10px] text-muted">
                  {{
                    t("Home.Bento.Projects.Count", {
                      count: formatNumber(projects.length),
                    })
                  }}
                </p>
              </div>
            </div>

            <p class="mt-3 line-clamp-2 max-w-[160px] text-sm leading-relaxed text-muted sm:max-w-[200px]">
              {{ t("Home.Bento.Projects.Desc") }}
            </p>
          </div>

          <div
            class="pointer-events-none absolute top-0 -right-1 hidden h-full w-[65%] items-center sm:flex md:right-3 md:w-[50%]"
          >
            <div
              class="grid w-full grid-cols-2 gap-2 rotate-3 opacity-50 grayscale transition-all duration-500 ease-out group-hover:rotate-0 group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transition-none"
            >
              <div
                v-for="(project, index) in projectThumbs"
                :key="project.id"
                class="relative aspect-[4/3] overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 shadow-lg transition-colors duration-500 group-hover:border-primary/20 dark:border-white/15 dark:bg-zinc-800"
                :class="index % 2 !== 0 && 'translate-y-3'"
              >
                <div class="absolute inset-0 flex items-center justify-center">
                  <UIcon name="i-lucide-briefcase" class="size-3 text-zinc-400/50" />
                </div>
                <NuxtImg
                  v-if="project.images.length"
                  :src="project.images[0]?.src"
                  :alt="project.title"
                  width="400"
                  height="300"
                  format="webp"
                  loading="lazy"
                  decoding="async"
                  class="relative size-full object-cover text-transparent"
                  @error="hideBrokenImage"
                />
              </div>
            </div>
          </div>
        </div>
      </BentoCard>

      <!-- ── ABOUT ── -->
      <BentoCard
        data-bento
        :to="localePath('/about')"
        :label="t('Home.Bento.About.Title')"
        class="row-span-2"
      >
        <div class="flex h-full flex-col p-5 sm:p-7">
          <div class="mb-2 flex items-center gap-2.5">
            <span
              class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10"
            >
              <UIcon name="i-lucide-user" class="size-5 text-primary" />
            </span>
            <div class="min-w-0">
              <h3
                class="truncate text-lg font-bold text-highlighted transition-colors duration-300 group-hover:text-primary"
              >
                {{ t("Home.Bento.About.Title") }}
              </h3>
              <p class="truncate text-[10px] text-muted">
                {{ t("Home.Bento.About.Role") }}
              </p>
            </div>
          </div>

          <p class="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
            {{ t("Home.Bento.About.Description") }}
          </p>

          <div
            class="relative mt-6 min-h-0 flex-1 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-900 dark:border-white/10"
          >
            <NuxtImg
              src="/yuichi.jpg"
              :alt="t('About.PortraitAlt')"
              width="800"
              height="1000"
              format="webp"
              loading="lazy"
              decoding="async"
              class="size-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 motion-reduce:transition-none"
            />
            <div
              class="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </BentoCard>

      <!-- ── ACHIEVEMENTS ── -->
      <BentoCard
        data-bento
        :to="localePath('/achievements')"
        :label="t('Home.Bento.Achievements.More')"
      >
        <div class="flex h-full flex-col p-5 sm:p-7">
          <div class="mb-2 flex items-center gap-2.5">
            <span
              class="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10"
            >
              <UIcon name="i-lucide-award" class="size-4 text-primary" />
            </span>
            <div class="min-w-0">
              <h3
                class="truncate text-sm font-bold text-highlighted transition-colors duration-300 group-hover:text-primary"
              >
                {{ t("Home.Bento.Achievements.Title") }}
              </h3>
              <p class="truncate text-[10px] text-muted">
                {{
                  t("Home.Bento.Achievements.Count", {
                    count: formatNumber(achievements.length),
                  })
                }}
              </p>
            </div>
          </div>

          <div
            class="mt-auto flex items-end gap-2 grayscale transition-all duration-500 group-hover:grayscale-0 motion-reduce:transition-none"
          >
            <div
              v-for="(item, index) in achievementThumbs"
              :key="item.id"
              class="relative flex-1 aspect-[4/3] overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 transition-all duration-500 group-hover:border-primary/20 dark:border-white/10 dark:bg-zinc-800"
              :class="index === 1 && 'translate-y-2 group-hover:translate-y-0'"
            >
              <div class="absolute inset-0 flex items-center justify-center">
                <UIcon name="i-lucide-trophy" class="size-4 text-primary/40" />
              </div>
              <div
                v-if="item.thumbnail"
                class="absolute inset-0 bg-cover bg-center"
                :style="{ backgroundImage: `url(${item.thumbnail})` }"
                role="img"
                :aria-label="item.name"
              />
            </div>
          </div>
        </div>
      </BentoCard>

      <!-- ── DASHBOARD ── -->
      <BentoCard
        data-bento
        :to="localePath('/dashboard')"
        :label="t('Home.Bento.Dashboard.Open')"
      >
        <div class="flex h-full flex-col p-5 sm:p-7">
          <div class="mb-2 flex items-center gap-2.5">
            <span
              class="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10"
            >
              <UIcon name="i-lucide-bar-chart-3" class="size-4 text-primary" />
            </span>
            <div class="min-w-0">
              <h3
                class="truncate text-sm font-bold text-highlighted transition-colors duration-300 group-hover:text-primary"
              >
                {{ t("Home.Bento.Dashboard.Title") }}
              </h3>
              <p class="truncate text-[10px] text-muted">
                {{ t("Home.Bento.Dashboard.Sub") }}
              </p>
            </div>
          </div>

          <div class="mt-auto grid grid-cols-3 gap-2">
            <div
              v-for="stat in dashboardStats"
              :key="stat.label"
              class="flex flex-col items-center gap-0.5 rounded-lg border border-zinc-200 bg-zinc-100 px-1 py-2 transition-colors duration-500 group-hover:border-primary/15 dark:border-white/5 dark:bg-white/[0.03]"
            >
              <UIcon
                :name="stat.icon"
                class="size-3 text-muted transition-colors duration-500 group-hover:text-primary"
              />
              <USkeleton v-if="stat.loading" class="h-5 w-8" />
              <span
                v-else
                class="text-sm font-bold text-highlighted tabular-nums"
              >
                {{ stat.value }}
              </span>
              <span class="text-[8px] text-muted">{{ stat.label }}</span>
            </div>
          </div>

          <USkeleton v-if="summaryLoading" class="mt-3 h-6 w-full" />
          <div v-else class="mt-3 flex h-6 items-end gap-[3px]">
            <span
              v-for="(bar, index) in chartBars"
              :key="index"
              class="flex-1 rounded-sm bg-zinc-300 transition-all duration-500 group-hover:bg-primary/30 motion-reduce:transition-none dark:bg-white/10"
              :style="{ height: `${bar}%`, transitionDelay: `${index * 30}ms` }"
              aria-hidden="true"
            />
          </div>
        </div>
      </BentoCard>

      <!-- ── SERVICES ── -->
      <BentoCard
        data-bento
        :to="localePath('/services')"
        :label="t('Home.Bento.Services.More')"
        class="md:col-span-2"
      >
        <div class="flex h-full flex-col p-5 sm:p-7">
          <div>
            <h3
              class="text-base font-bold text-highlighted transition-colors duration-300 group-hover:text-primary"
            >
              {{ t("Home.Bento.Services.Title") }}
            </h3>
            <p class="text-[10px] text-muted">
              {{ t("Home.Bento.Services.Sub") }}
            </p>
          </div>

          <div class="relative mt-1 min-h-0 flex-1 overflow-hidden">
            <div class="credits-fade-mask pointer-events-none absolute inset-0 z-10" />
            <div class="credits-scroll absolute top-0 right-8">
              <div
                v-for="(service, index) in serviceLoop"
                :key="`${service.id}-${index}`"
                class="flex flex-col items-end py-2"
              >
                <span
                  class="text-lg font-bold tracking-wide text-zinc-700 transition-colors duration-500 group-hover:text-zinc-900 dark:text-zinc-300 dark:group-hover:text-white"
                >
                  {{ service.title }}
                </span>
                <span
                  class="mt-0.5 font-mono text-[9px] tracking-[0.2em] text-zinc-400 uppercase dark:text-zinc-600"
                >
                  ━━━ ✦ ━━━
                </span>
              </div>
            </div>
          </div>
        </div>
      </BentoCard>

      <!-- ── CONTACT ── -->
      <BentoCard
        data-bento
        :to="localePath('/contact')"
        :label="t('Home.Bento.Contact.More')"
      >
        <div class="flex h-full flex-col p-5 sm:p-7">
          <div class="mb-2 flex items-center gap-2.5">
            <span
              class="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10"
            >
              <UIcon name="i-lucide-mail" class="size-4 text-primary" />
            </span>
            <div class="min-w-0">
              <h3
                class="truncate text-sm font-bold text-highlighted transition-colors duration-300 group-hover:text-primary"
              >
                {{ t("Home.Bento.Contact.Title") }}
              </h3>
              <p class="truncate text-[10px] text-muted">
                {{ t("Home.Bento.Contact.Sub") }}
              </p>
            </div>
          </div>

          <div class="relative mt-1 min-h-0 flex-1 overflow-hidden">
            <div class="credits-fade-mask pointer-events-none absolute inset-0 z-10" />
            <div class="credits-scroll">
              <div
                v-for="(item, index) in contactLoop"
                :key="`${item.id}-${index}`"
                class="flex items-center gap-2.5 py-1.5"
              >
                <span
                  class="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-md border border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-zinc-800"
                >
                  <UIcon :name="item.icon" class="size-3.5 text-primary" />
                </span>
                <div class="min-w-0 flex-1">
                  <p class="truncate text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                    {{ item.title }}
                  </p>
                  <p class="truncate text-[9px] text-muted">
                    {{ item.description }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </BentoCard>
    </div>
  </section>
</template>

<style scoped>
.credits-scroll {
  animation: credits-scroll 12s linear infinite;
}

.group:hover .credits-scroll {
  animation-play-state: paused;
}

.credits-fade-mask {
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black 20%,
    black 80%,
    transparent 100%
  );
  mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black 20%,
    black 80%,
    transparent 100%
  );
}

@keyframes credits-scroll {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .credits-scroll {
    animation: none;
  }
}
</style>
