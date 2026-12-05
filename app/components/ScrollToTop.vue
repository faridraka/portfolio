<script setup lang="ts">
const { t } = useI18n();
const { y } = useWindowScroll();

const visible = computed(() => y.value > 240);

function scrollToTop() {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  window.scrollTo({
    top: 0,
    behavior: reduceMotion ? "auto" : "smooth",
  });
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out motion-reduce:transition-none"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in motion-reduce:transition-none"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-2"
  >
    <UButton
      v-show="visible"
      icon="i-lucide-arrow-up"
      color="primary"
      size="lg"
      square
      class="fixed bottom-6 end-6 z-40 rounded-full shadow-lg"
      :aria-label="t('Nav.ScrollToTop')"
      @click="scrollToTop"
    />
  </Transition>
</template>
