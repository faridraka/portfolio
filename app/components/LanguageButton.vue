<script setup lang="ts">
const { locale, setLocale, t } = useI18n();

withDefaults(
  defineProps<{
    size?: "xs" | "sm" | "md" | "lg" | "xl";
  }>(),
  {
    size: "md",
  },
);

const languages = [
  { code: "en", label: "EN" },
  { code: "id", label: "ID" },
  { code: "ja", label: "JP" },
] as const;

const current = computed(
  () => languages.find((l) => l.code === locale.value) ?? languages[0],
);

const label = computed(() => `${t("Nav.Language")}: ${current.value.label}`);

function next() {
  const index = languages.findIndex((l) => l.code === locale.value);
  const nextLang = languages[(index + 1) % languages.length] ?? languages[0];
  setLocale(nextLang.code);
}
</script>

<template>
  <UButton
    color="neutral"
    variant="ghost"
    :size="size"
    :label="current.label"
    :aria-label="label"
    @click="next"
  />
</template>
