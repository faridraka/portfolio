<script setup lang="ts">
import { usePageSeo } from "~/composables/usePageSeo";

const { t } = useI18n();

usePageSeo("Home");

definePageMeta({
  key: "home",
  scrollToTop: (to, from) =>
    String(to.name).split("___")[0] !== String(from.name).split("___")[0],
});
</script>
<template>
  <section class="flex flex-col gap-8">
    <div>
      <h1 class="text-5xl font-bold tracking-tighter flex items-center gap-2">
        {{ t("Home.Hero.Greeting") }}
        <UIcon name="icon-park-outline:success" class="text-primary" />
      </h1>
      <div class="flex items-center gap-2 text-muted">
        <UIcon name="at-icons:location" class="size-4" />
        <h3>{{ t("Home.Hero.Location") }}</h3>
        &middot;
        <span class="text-primary animate-pulse">{{
          t("Home.Hero.Mode")
        }}</span>
      </div>
    </div>
    <p>{{ t("Home.Hero.Intro") }}</p>
    <hr class="text-zinc-300 dark:text-zinc-900" />

    <SkillList />

    <HomeBento />
  </section>
</template>
