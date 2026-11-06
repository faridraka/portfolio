// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/ui", "@nuxt/image", "@nuxtjs/i18n", "@vueuse/nuxt",],
  css: ["~/assets/css/main.css"],
  i18n: {
    defaultLocale: "en",
    strategy: "prefix_except_default",
    locales: [
      {
        code: "en",
        name: "English",
        files: ["en/nav.json"],
      },
      {
        code: "id",
        name: "Indonesian",
        files: ["id/nav.json"],
      },
      {
        code: "ja",
        name: "日本語",
        files: ["ja/nav.json"],
      },
    ],
  },
});
