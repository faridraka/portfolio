<script setup lang="ts">
const { locale, setLocale } = useI18n();

const languages = [
  { code: "en", label: "EN" },
  { code: "id", label: "ID" },
  { code: "ja", label: "JP"},
] as const;

const current = computed(
  () => languages.find((l) => l.code === locale.value) ?? languages[0],
);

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
      :label="current.label"
      @click="next"
    />
</template>
