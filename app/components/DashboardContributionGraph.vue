<script setup lang="ts">
import type { GitHubContributionDay } from "#shared/types/dashboard";

const props = defineProps<{
  days: GitHubContributionDay[];
}>();

const { t, locale } = useI18n();

const dateFormatter = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }),
);

const numberFormatter = computed(
  () => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 0 }),
);

const total = computed(() =>
  props.days.reduce((sum, day) => sum + day.count, 0),
);

const cells = computed(() => {
  const sorted = [...props.days].sort((a, b) =>
    a.date.localeCompare(b.date),
  );

  if (!sorted.length) return [];

  const offset = new Date(`${sorted[0]!.date}T00:00:00Z`).getUTCDay();

  return [
    ...Array.from({ length: offset }, () => null),
    ...sorted,
  ] as (GitHubContributionDay | null)[];
});

const levelClass = [
  "bg-zinc-100 dark:bg-zinc-800",
  "bg-primary/20 dark:bg-primary/25",
  "bg-primary/40 dark:bg-primary/45",
  "bg-primary/70 dark:bg-primary/75",
  "bg-primary",
];

function formatDate(date: string) {
  return dateFormatter.value.format(new Date(`${date}T00:00:00Z`));
}

function label(day: GitHubContributionDay) {
  const date = formatDate(day.date);

  if (day.count === 0) {
    return t("Dashboard.GitHub.ContributionNone", { date });
  }

  if (day.count === 1) {
    return t("Dashboard.GitHub.ContributionOne", { date });
  }

  return t("Dashboard.GitHub.ContributionMany", {
    count: numberFormatter.value.format(day.count),
    date,
  });
}
</script>

<template>
  <div>
    <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
      <p class="text-xs text-muted">
        {{
          t("Dashboard.GitHub.ContributionsTotal", {
            count: numberFormatter.format(total),
          })
        }}
      </p>

      <div class="flex items-center gap-1.5 text-[10px] text-muted">
        <span>{{ t("Dashboard.GitHub.Less") }}</span>
        <span
          v-for="(className, index) in levelClass"
          :key="index"
          class="size-2.5 rounded-[2px]"
          :class="className"
          aria-hidden="true"
        />
        <span>{{ t("Dashboard.GitHub.More") }}</span>
      </div>
    </div>

    <div class="overflow-x-auto pb-1">
      <div
        class="grid w-max grid-flow-col grid-rows-[repeat(7,0.625rem)] auto-cols-[0.625rem] gap-0.5"
        role="img"
        :aria-label="
          t('Dashboard.GitHub.ContributionsTotal', {
            count: numberFormatter.format(total),
          })
        "
      >
        <template
          v-for="(day, index) in cells"
          :key="day?.date ?? `blank-${index}`"
        >
          <span
            v-if="day"
            class="size-2.5 rounded-[2px]"
            :class="levelClass[day.level] ?? levelClass[0]"
            :title="label(day)"
          />
          <span v-else class="size-2.5" aria-hidden="true" />
        </template>
      </div>
    </div>
  </div>
</template>
