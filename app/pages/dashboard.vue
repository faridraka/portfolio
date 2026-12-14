<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import type {
  DashboardSummary,
  GitHubProfile,
  TopPage,
} from "#shared/types/dashboard";
import { usePageSeo } from "~/composables/usePageSeo";

type Range = 7 | 30 | 90;
type TopPageRow = TopPage & { rank: number };

const { t, locale } = useI18n();

usePageSeo("Dashboard", { noindex: true });

const range = ref<Range>(30);

const rangeItems = computed(() =>
  ([7, 30, 90] as Range[]).map((value) => ({
    label: t("Dashboard.Range.Days", { count: value }),
    value,
  })),
);

const {
  data: summary,
  pending,
  error,
  refresh: refreshSummary,
} = useLazyFetch<DashboardSummary>("/api/dashboard/summary", {
  query: { days: range },
  key: "dashboard-summary",
  watch: [range],
});

const {
  data: github,
  pending: githubPending,
  refresh: refreshGithub,
} = useLazyFetch<GitHubProfile | null>("/api/dashboard/github", {
  key: "dashboard-github",
});

const cardUi = {
  root: "rounded-2xl border border-zinc-200/80 bg-white ring-0 dark:border-zinc-800/80 dark:bg-zinc-900/40",
  header: "px-5 py-4 sm:px-6",
  body: "px-5 py-5 sm:px-6",
  footer: "px-5 py-4 sm:px-6",
};

const numberFormatter = computed(
  () => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 0 }),
);
const decimalFormatter = computed(
  () => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 1 }),
);

function formatNumber(value: number, decimals = 0) {
  return (decimals ? decimalFormatter.value : numberFormatter.value).format(
    value,
  );
}

const timeFormatter = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    }),
);

const dateFormatter = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, {
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }),
);

function formatDate(date: string) {
  return dateFormatter.value.format(new Date(`${date}T00:00:00Z`));
}

const updatedLabel = computed(() =>
  summary.value
    ? timeFormatter.value.format(new Date(summary.value.generatedAt))
    : "—",
);

const clientNow = ref<Date | null>(null);
let clockTimer: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
  clientNow.value = new Date();
  clockTimer = setInterval(() => {
    clientNow.value = new Date();
  }, 60_000);
});

onBeforeUnmount(() => {
  if (clockTimer) clearInterval(clockTimer);
});

function formatRelative(value: string) {
  const reference =
    clientNow.value ??
    (summary.value ? new Date(summary.value.generatedAt) : new Date());
  const diff = reference.getTime() - new Date(value).getTime();
  const minutes = Math.max(0, Math.round(diff / 60_000));

  if (minutes < 1) return t("Dashboard.Recent.Now");
  if (minutes < 60) return t("Dashboard.Recent.Minute", { n: minutes });

  const hours = Math.round(minutes / 60);
  if (hours < 24) return t("Dashboard.Recent.Hour", { n: hours });

  return t("Dashboard.Recent.Day", { n: Math.round(hours / 24) });
}

const stats = computed(() => {
  const data = summary.value;
  if (!data) return [];

  const viewSpark = data.daily.map((point) => point.views);
  const visitorSpark = data.daily.map((point) => point.visitors);

  return [
    {
      key: "views",
      icon: "i-lucide-eye",
      label: t("Dashboard.Stats.Views"),
      value: data.totals.views,
      hint: t("Dashboard.Stats.ViewsHint"),
      spark: viewSpark,
      change: data.change.views,
      decimals: 0,
    },
    {
      key: "visitors",
      icon: "i-lucide-users",
      label: t("Dashboard.Stats.Visitors"),
      value: data.totals.visitors,
      hint: t("Dashboard.Stats.VisitorsHint"),
      spark: visitorSpark,
      change: data.change.visitors,
      decimals: 0,
    },
    {
      key: "today",
      icon: "i-lucide-sun",
      label: t("Dashboard.Stats.Today"),
      value: data.totals.today,
      hint: t("Dashboard.Stats.TodayHint"),
      spark: viewSpark.slice(-7),
      change: null,
      decimals: 0,
    },
    {
      key: "average",
      icon: "i-lucide-activity",
      label: t("Dashboard.Stats.Average"),
      value: data.totals.avgPerDay,
      hint: data.totals.peak
        ? t("Dashboard.Stats.PeakHint", {
            date: formatDate(data.totals.peak.date),
            count: formatNumber(data.totals.peak.views),
          })
        : t("Dashboard.Stats.AverageHint"),
      spark: viewSpark,
      change: null,
      decimals: 1,
    },
  ];
});

const hasData = computed(() => (summary.value?.totals.views ?? 0) > 0);
const hasDevices = computed(() => (summary.value?.devices.length ?? 0) > 0);
const hasRecent = computed(() => (summary.value?.recent.length ?? 0) > 0);

const topPages = computed<TopPageRow[]>(
  () =>
    summary.value?.topPages.map((page, index) => ({
      ...page,
      rank: index + 1,
    })) ?? [],
);

const pageColumns = computed<TableColumn<TopPageRow>[]>(() => [
  {
    accessorKey: "rank",
    header: "#",
    meta: { class: { th: "w-10", td: "w-10" } },
  },
  { accessorKey: "path", header: t("Dashboard.TopPages.Page") },
  {
    accessorKey: "views",
    header: t("Dashboard.TopPages.Views"),
    meta: { class: { th: "text-right", td: "text-right" } },
  },
  {
    accessorKey: "share",
    header: t("Dashboard.TopPages.Share"),
    meta: { class: { th: "text-right", td: "text-right" } },
  },
]);

const recentItems = computed(
  () =>
    summary.value?.recent.slice(0, 6).map((visit) => ({
      id: visit.id,
      icon:
        visit.device === "mobile"
          ? "i-lucide-smartphone"
          : visit.device === "tablet"
            ? "i-lucide-tablet"
            : "i-lucide-monitor",
      title: visit.path,
      description: `${t(`Dashboard.Devices.${visit.device}`)} · ${
        visit.referrer || t("Dashboard.Recent.Direct")
      }`,
      date: formatRelative(visit.createdAt),
      device: visit.device,
    })) ?? [],
);

const githubStats = computed(() => {
  const profile = github.value;
  if (!profile) return [];

  return [
    { label: t("Dashboard.GitHub.Repos"), value: profile.publicRepos },
    { label: t("Dashboard.GitHub.Followers"), value: profile.followers },
    { label: t("Dashboard.GitHub.Following"), value: profile.following },
  ];
});

const refreshing = computed(() => pending.value || githubPending.value);

async function refreshAll() {
  await Promise.all([refreshSummary(), refreshGithub()]);
}

definePageMeta({
  key: "dashboard",
  scrollToTop: (to, from) =>
    String(to.name).split("___")[0] !== String(from.name).split("___")[0],
});
</script>

<template>
  <div class="w-full pb-20">
    <Header
      :title="t('Dashboard.Title')"
      :description="t('Dashboard.Description')"
      :eyebrow="t('Dashboard.Eyebrow')"
      icon="i-lucide-layout-dashboard"
      size="page"
    >
      <template #meta>
        <p v-if="summary" class="text-xs text-muted">
          {{ t("Dashboard.Updated", { time: updatedLabel }) }} · UTC
        </p>
      </template>

      <template #actions>
        <UBadge
          color="success"
          variant="subtle"
          class="hidden items-center gap-1.5 sm:inline-flex"
        >
          <span class="relative flex size-1.5" aria-hidden="true">
            <span
              class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75"
            />
            <span
              class="relative inline-flex size-1.5 rounded-full bg-emerald-500"
            />
          </span>
          {{ t("Dashboard.Live") }}
        </UBadge>

        <USelect
          v-model="range"
          :items="rangeItems"
          icon="i-lucide-calendar-range"
          class="w-32"
          :ui="{ base: 'rounded-xl' }"
        />

        <UButton
          icon="i-lucide-refresh-cw"
          color="neutral"
          variant="outline"
          :loading="refreshing"
          :label="t('Dashboard.Refresh')"
          class="max-sm:px-2.5 max-sm:[&>span]:hidden"
          @click="refreshAll"
        />
      </template>
    </Header>

    <UAlert
      v-if="error && !summary"
      color="error"
      variant="subtle"
      icon="i-lucide-database-zap"
      class="mt-8"
      :title="t('Dashboard.Setup.Title')"
    >
      <template #description>
        <div class="space-y-4">
          <p>{{ t("Dashboard.Setup.Description") }}</p>

          <div class="grid gap-2 sm:grid-cols-2">
            <pre
              class="overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
            ><code>DATABASE_URL="postgres://..."</code></pre>
            <pre
              class="overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
            ><code>npx drizzle-kit migrate</code></pre>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <UButton
              size="sm"
              icon="i-lucide-refresh-cw"
              :loading="pending"
              @click="refreshAll"
            >
              {{ t("Dashboard.Setup.Retry") }}
            </UButton>
            <UButton
              size="sm"
              color="neutral"
              variant="outline"
              icon="i-lucide-book-open"
              to="https://github.com/faridraka/portfolio#dashboard-analytics"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ t("Dashboard.Setup.Docs") }}
            </UButton>
          </div>

          <p class="font-mono text-[11px] text-muted">{{ error.message }}</p>
        </div>
      </template>
    </UAlert>

    <div
      v-else-if="pending && !summary"
      class="mt-8 space-y-3 sm:space-y-4"
      aria-hidden="true"
    >
      <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <UCard v-for="index in 4" :key="index" :ui="cardUi">
          <USkeleton class="h-24 w-full rounded-lg" />
        </UCard>
      </div>
      <div class="grid gap-3 sm:gap-4 lg:grid-cols-12">
        <UCard class="lg:col-span-8" :ui="cardUi">
          <USkeleton class="h-72 w-full rounded-lg" />
        </UCard>
        <UCard class="lg:col-span-4" :ui="cardUi">
          <USkeleton class="h-72 w-full rounded-lg" />
        </UCard>
      </div>
    </div>

    <div v-else-if="summary" class="mt-8 space-y-3 sm:space-y-4">
      <section
        class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        :aria-label="t('Dashboard.Eyebrow')"
      >
        <UCard
          v-for="stat in stats"
          :key="stat.key"
          :ui="cardUi"
          class="transition-colors hover:border-primary/30"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex min-w-0 items-center gap-2">
              <span
                class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
              >
                <UIcon :name="stat.icon" class="size-4" />
              </span>
              <p
                class="truncate text-[11px] font-medium uppercase tracking-[0.14em] text-muted"
              >
                {{ stat.label }}
              </p>
            </div>

            <UBadge
              v-if="stat.change !== null"
              :color="(stat.change ?? 0) >= 0 ? 'success' : 'error'"
              variant="subtle"
              size="sm"
              class="shrink-0"
              :title="t('Dashboard.Change')"
            >
              <UIcon
                :name="
                  (stat.change ?? 0) >= 0
                    ? 'i-lucide-trending-up'
                    : 'i-lucide-trending-down'
                "
                class="size-3"
              />
              {{ Math.abs(stat.change ?? 0) }}%
            </UBadge>
          </div>

          <div class="mt-5 flex items-end justify-between gap-4">
            <div class="min-w-0">
              <p
                class="text-3xl font-semibold leading-none tracking-tight text-highlighted tabular-nums"
              >
                {{ formatNumber(stat.value, stat.decimals) }}
              </p>
              <p class="mt-2 truncate text-xs text-muted">{{ stat.hint }}</p>
            </div>

            <DashboardSparkline
              v-if="stat.spark.length"
              :values="stat.spark"
              class="h-10 w-20 shrink-0 text-primary/70"
            />
          </div>
        </UCard>
      </section>

      <section class="grid gap-3 sm:gap-4 lg:grid-cols-12">
        <UCard class="lg:col-span-8" :ui="cardUi">
          <template #header>
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 class="text-sm font-semibold text-highlighted">
                  {{ t("Dashboard.Chart.Title") }}
                </h2>
                <p class="mt-0.5 text-xs text-muted">
                  {{ t("Dashboard.Chart.Description") }}
                </p>
              </div>
              <UBadge
                color="neutral"
                variant="subtle"
                :label="t('Dashboard.Range.Days', { count: summary.days })"
              />
            </div>
          </template>

          <DashboardTrendChart v-if="hasData" :data="summary.daily" />
          <UEmpty
            v-else
            icon="i-lucide-chart-no-axes-column"
            :title="t('Dashboard.Chart.Empty')"
            class="py-12"
          />
        </UCard>

        <UCard class="lg:col-span-4" :ui="cardUi">
          <template #header>
            <div>
              <h2 class="text-sm font-semibold text-highlighted">
                {{ t("Dashboard.Devices.Title") }}
              </h2>
              <p class="mt-0.5 text-xs text-muted">
                {{ t("Dashboard.Devices.Description") }}
              </p>
            </div>
          </template>

          <DashboardDonut v-if="hasDevices" :items="summary.devices" />
          <UEmpty
            v-else
            icon="i-lucide-monitor-smartphone"
            :title="t('Dashboard.Devices.Empty')"
            class="py-10"
          />
        </UCard>
      </section>

      <section class="grid gap-3 sm:gap-4 lg:grid-cols-12">
        <UCard class="lg:col-span-7" :ui="cardUi">
          <template #header>
            <div class="flex items-start justify-between gap-3">
              <div>
                <h2 class="text-sm font-semibold text-highlighted">
                  {{ t("Dashboard.TopPages.Title") }}
                </h2>
                <p class="mt-0.5 text-xs text-muted">
                  {{
                    t("Dashboard.TopPages.Description", {
                      count: topPages.length,
                    })
                  }}
                </p>
              </div>
              <UBadge
                color="neutral"
                variant="subtle"
                :label="formatNumber(summary.totals.pages)"
              />
            </div>
          </template>

          <UTable
            v-if="topPages.length"
            :data="topPages"
            :columns="pageColumns"
            :ui="{
              root: 'overflow-x-auto',
              th: 'text-[10px] font-medium uppercase tracking-[0.12em] text-muted',
              td: 'py-2.5',
            }"
          >
            <template #rank-cell="{ row }">
              <span class="text-xs tabular-nums text-muted">
                {{ String(row.original.rank).padStart(2, "0") }}
              </span>
            </template>

            <template #path-cell="{ row }">
              <div class="flex min-w-0 items-center gap-2.5">
                <span
                  class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-muted dark:bg-zinc-800"
                >
                  <UIcon name="i-lucide-file-text" class="size-3.5" />
                </span>
                <div class="min-w-0">
                  <p
                    class="truncate font-mono text-xs font-medium text-highlighted"
                  >
                    {{ row.original.path }}
                  </p>
                  <p class="text-[10px] text-muted">
                    {{
                      t("Dashboard.TopPages.Visitors", {
                        count: row.original.visitors,
                      })
                    }}
                  </p>
                </div>
              </div>
            </template>

            <template #views-cell="{ row }">
              <span class="text-sm font-medium text-highlighted tabular-nums">
                {{ formatNumber(row.original.views) }}
              </span>
            </template>

            <template #share-cell="{ row }">
              <div class="flex items-center justify-end gap-2">
                <UProgress
                  :model-value="row.original.share"
                  size="xs"
                  class="w-16"
                  :ui="{ indicator: 'rounded-full' }"
                />
                <span class="w-9 text-right text-xs text-muted tabular-nums">
                  {{ Math.round(row.original.share) }}%
                </span>
              </div>
            </template>
          </UTable>

          <UEmpty
            v-else
            icon="i-lucide-file-question"
            :title="t('Dashboard.TopPages.Empty')"
            class="py-10"
          />
        </UCard>

        <UCard class="lg:col-span-5" :ui="cardUi">
          <template #header>
            <div class="flex items-start justify-between gap-3">
              <div>
                <h2 class="text-sm font-semibold text-highlighted">
                  {{ t("Dashboard.Recent.Title") }}
                </h2>
                <p class="mt-0.5 text-xs text-muted">
                  {{ t("Dashboard.Recent.Description") }}
                </p>
              </div>
              <UBadge
                v-if="hasRecent"
                color="success"
                variant="subtle"
                :label="t('Dashboard.Live')"
              />
            </div>
          </template>

          <UTimeline
            v-if="hasRecent"
            :items="recentItems"
            size="sm"
            :ui="{
              root: 'gap-0',
              item: 'gap-3',
              container: 'pt-0.5',
              wrapper: 'pb-5',
              separator: 'w-px bg-zinc-200 dark:bg-zinc-800',
              indicator: 'ring-1 ring-zinc-200 shadow-sm dark:ring-zinc-700',
            }"
          >
            <template #title="{ item }">
              <div class="flex min-w-0 flex-wrap items-center gap-2">
                <span
                  class="truncate font-mono text-xs font-medium text-highlighted"
                >
                  {{ item.title }}
                </span>
                <UBadge
                  size="sm"
                  variant="subtle"
                  color="neutral"
                  :label="t(`Dashboard.Devices.${item.device}`)"
                />
              </div>
            </template>

            <template #description="{ item }">
              <span class="text-xs text-muted">{{ item.description }}</span>
            </template>

            <template #date="{ item }">
              <span class="text-[10px] uppercase tracking-[0.12em] text-muted">
                {{ item.date }}
              </span>
            </template>
          </UTimeline>

          <UEmpty
            v-else
            icon="i-lucide-history"
            :title="t('Dashboard.Recent.Empty')"
            class="py-10"
          />
        </UCard>
      </section>

      <section>
        <UCard :ui="cardUi">
          <template #header>
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 class="text-sm font-semibold text-highlighted">
                  {{ t("Dashboard.GitHub.Title") }}
                </h2>
                <p class="mt-0.5 text-xs text-muted">
                  {{ t("Dashboard.GitHub.Description") }}
                </p>
              </div>
              <UBadge
                v-if="github"
                color="neutral"
                variant="subtle"
                :label="`@${github.login}`"
              />
            </div>
          </template>

          <div
            v-if="github"
            class="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)]"
          >
            <div class="flex flex-col gap-5">
              <UUser
                :name="github.name || github.login"
                :description="github.bio || `@${github.login}`"
                :avatar="{
                  src: github.avatarUrl,
                  alt: github.name || github.login,
                }"
                size="xl"
              />

              <div class="grid grid-cols-3 gap-2">
                <div
                  v-for="stat in githubStats"
                  :key="stat.label"
                  class="rounded-xl border border-zinc-200 p-3 dark:border-zinc-800"
                >
                  <p
                    class="text-lg font-semibold leading-none text-highlighted tabular-nums"
                  >
                    {{ formatNumber(stat.value) }}
                  </p>
                  <p
                    class="mt-1.5 text-[10px] uppercase tracking-[0.12em] text-muted"
                  >
                    {{ stat.label }}
                  </p>
                </div>
              </div>

              <UButton
                :to="github.htmlUrl"
                target="_blank"
                rel="noopener noreferrer"
                icon="i-simple-icons-github"
                color="neutral"
                variant="outline"
                block
              >
                {{ t("Dashboard.GitHub.View") }}
              </UButton>
            </div>

            <div v-if="github.repos.length" class="grid gap-2 sm:grid-cols-2">
              <a
                v-for="repo in github.repos"
                :key="repo.name"
                :href="repo.htmlUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="group rounded-xl border border-zinc-200 p-3.5 transition-colors hover:border-primary/40 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/40"
              >
                <div class="flex items-center justify-between gap-2">
                  <span
                    class="truncate font-mono text-xs font-medium text-highlighted"
                  >
                    {{ repo.name }}
                  </span>
                  <UIcon
                    name="i-lucide-arrow-up-right"
                    class="size-3.5 shrink-0 text-muted transition-colors group-hover:text-primary"
                  />
                </div>

                <p class="mt-1.5 line-clamp-2 text-xs text-muted">
                  {{ repo.description || "—" }}
                </p>

                <div
                  class="mt-2.5 flex items-center gap-3 text-[10px] text-muted"
                >
                  <span
                    v-if="repo.language"
                    class="inline-flex items-center gap-1"
                  >
                    <span
                      class="size-1.5 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    {{ repo.language }}
                  </span>
                  <span class="inline-flex items-center gap-1">
                    <UIcon name="i-lucide-star" class="size-3" />
                    {{ repo.stars }}
                  </span>
                  <span class="ml-auto">
                    {{
                      t("Dashboard.GitHub.Updated", {
                        date: formatDate(repo.updatedAt.slice(0, 10)),
                      })
                    }}
                  </span>
                </div>
              </a>
            </div>

            <UEmpty
              v-else
              icon="i-lucide-folder-git-2"
              :title="t('Dashboard.GitHub.Empty')"
              class="py-8"
            />

            <div
              v-if="github.contributions"
              class="min-w-0 border-t border-zinc-200 pt-6 dark:border-zinc-800 lg:col-span-2"
            >
              <div class="mb-3">
                <h3 class="text-sm font-semibold text-highlighted">
                  {{ t("Dashboard.GitHub.Contributions") }}
                </h3>
                <p class="mt-0.5 text-xs text-muted">
                  {{ t("Dashboard.GitHub.ContributionsHint") }}
                </p>
              </div>

              <DashboardContributionGraph :days="github.contributions.days" />
            </div>
          </div>

          <div
            v-else-if="githubPending"
            class="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)]"
            aria-hidden="true"
          >
            <USkeleton class="h-48 w-full rounded-xl" />
            <USkeleton class="h-48 w-full rounded-xl" />
          </div>

          <UEmpty
            v-else
            icon="i-simple-icons-github"
            :title="t('Dashboard.GitHub.Empty')"
            class="py-10"
          />
        </UCard>
      </section>

      <p
        class="flex items-center justify-center gap-1.5 pt-2 text-center text-[11px] text-muted"
      >
        <UIcon name="i-lucide-shield-check" class="size-3.5" />
        {{ t("Dashboard.Footer") }}
      </p>
    </div>
  </div>
</template>
