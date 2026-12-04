<script setup lang="ts">
const head = useLocaleHead({ dir: false, seo: true });

useHead({
  htmlAttrs: { lang: () => head.value.htmlAttrs?.lang as string },
  link: () => head.value.link ?? [],
  meta: () => head.value.meta ?? [],
  titleTemplate: (title) =>
    title ? `${title} | ${SITE_NAME}` : SITE_NAME,
});

useSeoMeta({
  ogSiteName: SITE_NAME,
  ogType: "website",
  twitterCard: "summary_large_image",
  // ogImage: "https://domainkamu.com/og-default.png", // 1200x630
});
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
