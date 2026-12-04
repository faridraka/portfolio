<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    values: number[];
    width?: number;
    height?: number;
  }>(),
  {
    width: 120,
    height: 40,
  },
);

const gradientId = useId();

const points = computed(() => {
  const values = props.values.length ? props.values : [0];
  const max = Math.max(...values, 1);
  const range = max || 1;

  return values.map((value, index) => ({
    x: values.length === 1 ? 0 : (index / (values.length - 1)) * props.width,
    y: props.height - 3 - (value / range) * (props.height - 6),
  }));
});

const line = computed(() =>
  points.value
    .map((point, index) => {
      const command = index === 0 ? "M" : "L";
      return `${command}${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
    })
    .join(" "),
);

const area = computed(
  () => `${line.value} L${props.width} ${props.height} L0 ${props.height} Z`,
);
</script>

<template>
  <svg
    :viewBox="`0 0 ${width} ${height}`"
    fill="none"
    class="overflow-visible"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="gradientId" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="currentColor" stop-opacity="0.28" />
        <stop offset="100%" stop-color="currentColor" stop-opacity="0" />
      </linearGradient>
    </defs>

    <path :d="area" :fill="`url(#${gradientId})`" />
    <path
      :d="line"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      vector-effect="non-scaling-stroke"
    />
  </svg>
</template>
