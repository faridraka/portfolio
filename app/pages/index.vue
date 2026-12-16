<script setup lang="ts">
import { usePageSeo } from "~/composables/usePageSeo";

const { t } = useI18n();

usePageSeo("Home");

const { data: featuredNotes } = await useAsyncData("home-featured-notes", () => {
  let query = queryCollection("notes");

  if (!import.meta.dev) {
    query = query.where("draft", "=", false);
  }

  return query.order("date", "DESC").limit(2).all();
});

definePageMeta({
  key: "home",
  scrollToTop: (to, from) =>
    String(to.name).split("___")[0] !== String(from.name).split("___")[0],
});
</script>
<template>
  <section class="flex flex-col gap-8">
    <div>
      <h1 class="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
        {{ t("Home.Hero.Greeting") }}
        <UIcon
          name="icon-park-outline:success"
          class="text-primary inline-block align-[-0.125em] ms-2"
        />
      </h1>
      <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
        <div class="flex min-w-0 items-center gap-2">
          <UIcon name="at-icons:location" class="size-4 shrink-0" />
          <h3>{{ t("Home.Hero.Location") }}</h3>
        </div>
        <div class="flex shrink-0 items-center gap-2 whitespace-nowrap">
          <span aria-hidden="true">&middot;</span>
          <span class="text-primary animate-pulse">{{
            t("Home.Hero.Mode")
          }}</span>
        </div>
      </div>
    </div>
    <p>{{ t("Home.Hero.Intro") }}</p>
    <hr class="text-zinc-300 dark:text-zinc-900" />

    <SkillList />

    <HomeFeatured :notes="featuredNotes ?? []" />

    <HomeBento />
  </section>
</template>
