<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>();

const statusCode = computed(() => props.error?.statusCode ?? 404);
const isNotFound = computed(() => statusCode.value === 404);

const heading = computed(() =>
  isNotFound.value ? "Oops! Page Not Found" : "This page failed to load",
);

const lead = computed(() =>
  isNotFound.value
    ? "Looks like you're lost in another dimension. The page you're looking for doesn't exist or has been moved."
    : "The server returned an error while building this page. Try again in a moment.",
);

useHead({
  title: computed(() => `${heading.value}`),
});

function goHome() {
  clearError({ redirect: "/" });
}
</script>

<template>
  <NuxtLayout>
    <main
      class="flex min-h-[calc(100dvh-8rem)] w-full flex-col items-center justify-center px-4 text-center"
    >
      <h1
        class="error-code text-9xl font-black text-zinc-200 tabular-nums dark:text-zinc-800"
      >
        {{ statusCode }}
      </h1>

      <div class="error-rise relative z-10 -mt-12">
        <h2 class="mb-2 text-2xl font-bold text-highlighted">{{ heading }}</h2>
        <p class="mx-auto mb-8 max-w-md text-muted">{{ lead }}</p>

        <div class="flex justify-center">
          <UButton
            icon="i-lucide-house"
            label="Back to Home"
            size="lg"
            color="primary"
            variant="outline"
            class="rounded-full font-bold transition-transform hover:scale-105"
            @click="goHome"
          />
        </div>
      </div>
    </main>
  </NuxtLayout>
</template>

<style scoped>
.error-code {
  animation: error-pop 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.error-rise {
  animation: error-rise 0.5s 0.2s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes error-pop {
  from {
    opacity: 0;
    transform: scale(0.5);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes error-rise {
  from {
    opacity: 0;
    transform: translateY(1.25rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .error-code,
  .error-rise {
    animation: none;
  }
}
</style>
