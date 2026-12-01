<script setup lang="ts">
type HeaderSize = "page" | "section";

interface Props {
  title: string;
  description?: string;
  icon?: string ;
  eyebrow?: string;
  size?: HeaderSize;
  divider?: boolean;
}

withDefaults(defineProps<Props>(), {
  size: "page",
  divider: true,
});

const sizes = {
  page: {
    wrapper: "gap-3 pb-6 sm:pb-8",
    title: "text-3xl font-bold sm:text-4xl lg:text-5xl",
    icon: "size-7 sm:size-8",
    description: "text-sm sm:text-base lg:text-lg",
  },
  section: {
    wrapper: "gap-2 pb-4",
    title: "text-lg font-semibold sm:text-xl",
    icon: "size-5",
    description: "text-sm",
  },
} as const;
</script>

<template>
  <div>
    <header
      class="flex flex-col sm:flex-row sm:items-start sm:justify-between"
      :class="[sizes[size].wrapper, divider && 'border-b border-default']"
    >
      <div class="min-w-0 space-y-1">
        <p
          v-if="eyebrow"
          class="text-[11px] font-semibold tracking-[0.18em] text-primary uppercase"
        >
          {{ eyebrow }}
        </p>

        <component
          :is="size === 'page' ? 'h1' : 'h2'"
          class="flex items-center gap-2 tracking-tight text-highlighted"
          :class="sizes[size].title"
        >
          <UIcon
            v-if="icon"
            :name="icon"
            class="shrink-0 text-primary"
            :class="sizes[size].icon"
          />
          <span>{{ title }}</span>
        </component>

        <p
          v-if="description"
          class="max-w-2xl text-pretty text-muted"
          :class="sizes[size].description"
        >
          {{ description }}
        </p>

        <slot name="meta" />
      </div>

      <div v-if="$slots.actions" class="flex shrink-0 items-center gap-2">
        <slot name="actions" />
      </div>
    </header>

    <slot />
  </div>
</template>
