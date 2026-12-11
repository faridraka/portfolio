<script setup lang="ts">
interface Props {
  to?: string;
  label?: string;
  color?: string;
  size?: number;
}

withDefaults(defineProps<Props>(), {
  color: "rgba(237, 33, 0, 0.08)",
  size: 320,
});
</script>

<template>
  <CardSpotlight
    :color="color"
    :size="size"
    class="group relative h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white will-change-transform transition-[background-color,border-color,box-shadow,translate,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-primary/20 hover:bg-zinc-50 hover:shadow-lg hover:shadow-primary/5 focus-within:border-primary/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-[#111] dark:hover:bg-[#161616]"
  >
    <NuxtLink
      v-if="to"
      :to="to"
      class="absolute inset-0 z-30 rounded-2xl focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset focus-visible:outline-none"
      :aria-label="label"
    />

    <div
      class="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-2xl"
      aria-hidden="true"
    >
      <span class="bento-shine" />
    </div>

    <UIcon
      name="i-lucide-arrow-up-right"
      class="pointer-events-none absolute top-5 right-5 z-30 size-4 text-zinc-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transition-none sm:top-7 sm:right-7 dark:text-zinc-700"
      aria-hidden="true"
    />

    <div
      class="relative z-20 flex h-full min-h-0 flex-col"
      :class="to && 'pointer-events-none'"
    >
      <slot />
    </div>
  </CardSpotlight>
</template>

<style scoped>
.bento-shine {
  position: absolute;
  top: 0;
  left: -16px;
  width: 60%;
  height: 100%;
  transform: translateX(-120%) skewX(-15deg);
  background: linear-gradient(
    105deg,
    transparent 30%,
    rgba(255, 255, 255, 0.04) 45%,
    rgba(237, 33, 0, 0.07) 50%,
    rgba(255, 255, 255, 0.04) 55%,
    transparent 70%
  );
}

.group:hover .bento-shine {
  animation: bento-shine 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  will-change: transform;
}

@keyframes bento-shine {
  from {
    transform: translateX(-120%) skewX(-15deg);
  }
  to {
    transform: translateX(280%) skewX(-15deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .group:hover .bento-shine {
    animation: none;
  }
}
</style>
