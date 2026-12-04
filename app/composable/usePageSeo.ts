export function usePageSeo(key: string, options: { noindex?: boolean } = {}) {
  const { t } = useI18n();

  const title = computed(() => t(`${key}.Seo.Title`));
  const fullTitle = computed(() => `${title.value} | ${SITE_NAME}`);
  const description = computed(() => t(`${key}.Seo.Description`));

  useSeoMeta({
    title,
    description,
    ogTitle: fullTitle,
    ogDescription: description,
    twitterTitle: fullTitle,
    twitterDescription: description,
    ...(options.noindex ? { robots: "noindex, nofollow" } : {}),
  });
}
