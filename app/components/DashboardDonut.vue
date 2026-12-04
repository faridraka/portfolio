<script setup lang="ts">
import type { DeviceSlice } from "#shared/types/dashboard";

const props = defineProps<{
  items: DeviceSlice[];
}>();

const { t, locale } = useI18n();

const numberFormatter = computed(
  () => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 0 }),
);

const total = computed(() =>
  props.items.reduce((sum, item) => sum + item.views, 0),
);

const segments = computed(() => {
  let offset = 0;

  return props.items.map((item) => {
    const percent = total.value ? (item.views / total.value) * 100 : 0;
    const segment = { ...item, percent, offset };

    offset += percent;

    return segment;
  });
});

const palette: Record<string, string> = {
  desktop: "#ed2100",
  mobile: "#f59e0b",
  tablet: "#a1a1aa",
  unknown: "#52525b",
};

function color(device: string) {
  return palette[device] ?? palette.unknown;
}

function progressColor(device: string) {
  if (device === "desktop") return "primary" as const;
  if (device === "mobile") return "warning" as const;
  return "neutral" as const;
}
</script>

<template>
  <div class="flex flex-col items-center gap-6 sm:flex-row lg:flex-col">
    <div class="relative size-40 shrink-0">
      <svg viewBox="0 0 42 42" class="size-full -rotate-90">
        <circle
          cx="21"
          cy="21"
          r="15.9155"
          fill="none"
          stroke="currentColor"
          class="text-zinc-200 dark:text-zinc-800"
          stroke-width="5"
        />
        <circle
          v-for="segment in segments"
          :key="segment.device"
          cx="21"
          cy="21"
          r="15.9155"
          fill="none"
          :stroke="color(segment.device)"
          stroke-width="5"
          pathLength="100"
          :stroke-dasharray="`${segment.percent} ${100 - segment.percent}`"
          :stroke-dashoffset="-segment.offset"
          stroke-linecap="butt"
        />
      </svg>

      <div class="absolute inset-0 flex flex-col items-center justify-center">
        <span
          class="text-2xl font-semibold tracking-tight text-highlighted tabular-nums"
        >
          {{ numberFormatter.format(total) }}
        </span>
        <span class="text-[10px] uppercase tracking-[0.16em] text-muted">
          {{ t("Dashboard.Chart.Views") }}
        </span>
      </div>
    </div>

    <ul class="w-full space-y-3">
      <li v-for="segment in segments" :key="segment.device">
        <div class="mb-1.5 flex items-center justify-between gap-2 text-xs">
          <span class="inline-flex items-center gap-1.5 text-muted">
            <span
              class="size-2 rounded-full"
              :style="{ backgroundColor: color(segment.device) }"
              aria-hidden="true"
            />
            {{ t(`Dashboard.Devices.${segment.device}`) }}
          </span>
          <span class="font-medium text-highlighted tabular-nums">
            {{ Math.round(segment.percent) }}%
          </span>
        </div>
        <UProgress
          :model-value="segment.percent"
          :color="progressColor(segment.device)"
          size="xs"
          :ui="{ indicator: 'rounded-full' }"
        />
      </li>
    </ul>
  </div>
</template>
