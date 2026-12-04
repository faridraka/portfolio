<script setup lang="ts">
import type { DailyPoint } from "#shared/types/dashboard";

const props = defineProps<{
  data: DailyPoint[];
}>();

const { t, locale } = useI18n();

const width = 760;
const height = 260;
const padding = { top: 16, right: 14, bottom: 30, left: 42 };
const innerWidth = width - padding.left - padding.right;
const innerHeight = height - padding.top - padding.bottom;

const gradientId = useId();
const activeIndex = ref<number | null>(null);

const maxValue = computed(() => {
  const max = Math.max(
    1,
    ...props.data.map((point) => Math.max(point.views, point.visitors)),
  );
  const magnitude = 10 ** Math.floor(Math.log10(max));
  const normalized = max / magnitude;
  const nice =
    normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;

  return nice * magnitude;
});

const tickValues = computed(() => {
  const max = maxValue.value;
  const steps = max >= 4 ? 4 : max;

  return Array.from({ length: steps + 1 }, (_, index) =>
    Math.round((max / steps) * index),
  );
});

const x = (index: number) =>
  padding.left +
  (props.data.length <= 1
    ? innerWidth / 2
    : (index / (props.data.length - 1)) * innerWidth);

const y = (value: number) =>
  padding.top + innerHeight - (value / maxValue.value) * innerHeight;

const bottomY = padding.top + innerHeight;

function smoothPath(points: { x: number; y: number }[]) {
  if (!points.length) return "";

  const first = points[0]!;
  let path = `M${first.x.toFixed(2)} ${first.y.toFixed(2)}`;

  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1]!;
    const current = points[index]!;
    const controlX = (previous.x + current.x) / 2;

    path += ` C${controlX.toFixed(2)} ${previous.y.toFixed(2)}, ${controlX.toFixed(2)} ${current.y.toFixed(2)}, ${current.x.toFixed(2)} ${current.y.toFixed(2)}`;
  }

  return path;
}

const viewPoints = computed(() =>
  props.data.map((point, index) => ({ x: x(index), y: y(point.views) })),
);
const visitorPoints = computed(() =>
  props.data.map((point, index) => ({ x: x(index), y: y(point.visitors) })),
);

const viewLine = computed(() => smoothPath(viewPoints.value));
const visitorLine = computed(() => smoothPath(visitorPoints.value));
const viewArea = computed(() => {
  if (!viewPoints.value.length) return "";
  const first = viewPoints.value[0]!;
  const last = viewPoints.value[viewPoints.value.length - 1]!;

  return `${viewLine.value} L${last.x.toFixed(2)} ${bottomY} L${first.x.toFixed(2)} ${bottomY} Z`;
});

const labelIndices = computed(() => {
  const count = props.data.length;
  if (count <= 1) return [0];

  const step = Math.max(1, Math.ceil(count / 6));
  const indices: number[] = [];

  for (let index = 0; index < count; index += step) indices.push(index);
  if (indices[indices.length - 1] !== count - 1) indices.push(count - 1);

  return indices;
});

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

function formatDateAt(index: number) {
  const point = props.data[index];
  return point ? formatDate(point.date) : "";
}

const activePoint = computed(() =>
  activeIndex.value === null ? null : props.data[activeIndex.value],
);

const activeX = computed(() =>
  activeIndex.value === null ? 0 : x(activeIndex.value),
);

const tooltipTop = computed(() => {
  if (!activePoint.value) return 0;

  return (
    (y(Math.max(activePoint.value.views, activePoint.value.visitors)) / height) *
    100
  );
});

const tooltipLeft = computed(() => {
  const percent = (activeX.value / width) * 100;
  return Math.min(88, Math.max(12, percent));
});

function onPointerMove(event: MouseEvent) {
  const target = event.currentTarget as SVGRectElement | null;
  if (!target) return;

  const rect = target.getBoundingClientRect();
  const pointerX = ((event.clientX - rect.left) / rect.width) * width;
  const rawIndex =
    props.data.length <= 1
      ? 0
      : Math.round(((pointerX - padding.left) / innerWidth) * (props.data.length - 1));

  activeIndex.value = Math.min(
    props.data.length - 1,
    Math.max(0, rawIndex),
  );
}
</script>

<template>
  <div class="relative w-full">
    <div class="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
      <span class="inline-flex items-center gap-1.5">
        <span class="size-2 rounded-full bg-primary" aria-hidden="true" />
        {{ t("Dashboard.Chart.Views") }}
      </span>
      <span class="inline-flex items-center gap-1.5">
        <span
          class="h-0.5 w-4 rounded-full bg-zinc-400 dark:bg-zinc-500"
          aria-hidden="true"
        />
        {{ t("Dashboard.Chart.Visitors") }}
      </span>
    </div>

    <div class="relative">
      <svg
        :viewBox="`0 0 ${width} ${height}`"
        class="h-auto w-full"
        role="img"
        :aria-label="t('Dashboard.Chart.Aria')"
      >
      <defs>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ed2100" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#ed2100" stop-opacity="0" />
        </linearGradient>
      </defs>

      <g class="text-zinc-200 dark:text-zinc-800">
        <line
          v-for="tick in tickValues"
          :key="`grid-${tick}`"
          :x1="padding.left"
          :x2="width - padding.right"
          :y1="y(tick)"
          :y2="y(tick)"
          stroke="currentColor"
          stroke-dasharray="4 6"
        />
      </g>

      <g class="fill-zinc-400 text-[10px] dark:fill-zinc-500">
        <text
          v-for="tick in tickValues"
          :key="`label-${tick}`"
          :x="padding.left - 10"
          :y="y(tick) + 3"
          text-anchor="end"
        >
          {{ tick }}
        </text>
        <text
          v-for="index in labelIndices"
          :key="`date-${index}`"
          :x="x(index)"
          :y="height - 8"
          text-anchor="middle"
        >
          {{ formatDateAt(index) }}
        </text>
      </g>

      <path :d="viewArea" :fill="`url(#${gradientId})`" />
      <path
        :d="visitorLine"
        fill="none"
        stroke="currentColor"
        class="text-zinc-400 dark:text-zinc-500"
        stroke-width="1.5"
        stroke-dasharray="5 5"
        stroke-linecap="round"
        vector-effect="non-scaling-stroke"
      />
      <path
        :d="viewLine"
        fill="none"
        stroke="#ed2100"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        vector-effect="non-scaling-stroke"
      />

      <g v-if="activeIndex !== null && activePoint">
        <line
          :x1="activeX"
          :x2="activeX"
          :y1="padding.top"
          :y2="bottomY"
          stroke="#ed2100"
          stroke-opacity="0.35"
          stroke-dasharray="4 4"
        />
        <circle
          :cx="activeX"
          :cy="y(activePoint.views)"
          r="4"
          fill="#ed2100"
          stroke="white"
          stroke-width="2"
        />
        <circle
          :cx="activeX"
          :cy="y(activePoint.visitors)"
          r="3.5"
          fill="#a1a1aa"
          stroke="white"
          stroke-width="2"
        />
      </g>

      <rect
        :x="padding.left"
        :y="padding.top"
        :width="innerWidth"
        :height="innerHeight"
        fill="transparent"
        @mousemove="onPointerMove"
        @mouseleave="activeIndex = null"
      />
    </svg>

    <div
      v-if="activePoint"
      class="pointer-events-none absolute z-10 w-40 -translate-x-1/2 -translate-y-[110%] rounded-xl border border-zinc-200 bg-white p-3 text-xs shadow-xl dark:border-zinc-700 dark:bg-zinc-900"
      :style="{ left: `${tooltipLeft}%`, top: `${tooltipTop}%` }"
    >
      <p class="font-medium text-highlighted">
        {{ formatDate(activePoint.date) }}
      </p>
      <div class="mt-2 space-y-1 text-muted">
        <p class="flex items-center justify-between gap-3">
          <span class="inline-flex items-center gap-1.5">
            <span class="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            {{ t("Dashboard.Chart.Views") }}
          </span>
          <span class="font-medium tabular-nums text-highlighted">
            {{ activePoint.views }}
          </span>
        </p>
        <p class="flex items-center justify-between gap-3">
          <span class="inline-flex items-center gap-1.5">
            <span class="size-1.5 rounded-full bg-zinc-400" aria-hidden="true" />
            {{ t("Dashboard.Chart.Visitors") }}
          </span>
          <span class="font-medium tabular-nums text-highlighted">
            {{ activePoint.visitors }}
          </span>
        </p>
      </div>
    </div>
    </div>
  </div>
</template>
