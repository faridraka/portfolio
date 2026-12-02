// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/ui", "@nuxt/image", "@nuxtjs/i18n", "@vueuse/nuxt",],
  css: ["~/assets/css/main.css"],
  icon: {
    clientBundle: {
      scan: true,
    },
  },
  i18n: {
    baseUrl: "https://faridraka.dev",
    defaultLocale: "en",
    strategy: "prefix_except_default",
    detectBrowserLanguage:{
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "all"
    },
    locales: [
      {
        code: "en",
        name: "English",
        files: ["en/nav.json", "en/error.json", 'en/contact.json', 'en/services.json', 'en/about.json'],
      },
      {
        code: "id",
        name: "Indonesian",
        files: ["id/nav.json", "id/error.json", 'id/contact.json', 'id/services.json', 'id/about.json'],
      },
      {
        code: "ja",
        name: "日本語",
        files: ["ja/nav.json", "ja/error.json", 'ja/contact.json', 'ja/services.json', 'ja/about.json'],
      },
    ],
  },
});
