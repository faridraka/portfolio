<script setup lang="ts">
const head = useLocaleHead({ dir: false, seo: true });

// Notes are written in English only, so /id/notes and /ja/notes point their
// canonical to the English URL and declare no language alternates.
const route = useRoute();
const notesUrl = computed(() => {
  const path = route.path.replace(/^\/(id|ja)(?=\/|$)/, "").replace(/\/+$/, "");
  return /^\/notes(\/|$)/.test(path) ? `${SITE_URL}${path}` : null;
});

const links = computed(() => {
  const list = head.value.link ?? [];
  const url = notesUrl.value;
  if (!url) return list;

  return list
    .filter((link) => link.rel !== "alternate")
    .map((link) => (link.rel === "canonical" ? { ...link, href: url } : link));
});

const metas = computed(() => {
  const list = head.value.meta ?? [];
  const url = notesUrl.value;
  if (!url) return list;

  return list
    .filter((meta) => meta.property !== "og:locale:alternate")
    .map((meta) => {
      if (meta.property === "og:url") return { ...meta, content: url };
      if (meta.property === "og:locale") return { ...meta, content: "en" };
      return meta;
    });
});

useHead({
  htmlAttrs: { lang: () => head.value.htmlAttrs?.lang as string },
  link: () => links.value,
  meta: () => metas.value,
  titleTemplate: (title) =>
    title ? `${title} | ${SITE_NAME}` : SITE_NAME,
});

useSeoMeta({
  ogSiteName: SITE_NAME,
  ogType: "website",
  twitterCard: "summary_large_image",
  ogImage: `${SITE_URL}/og-default.png`,
  twitterImage: `${SITE_URL}/og-default.png`,
  author: "Farid Raka Pratama",
});
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator color="var(--ui-primary)" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
