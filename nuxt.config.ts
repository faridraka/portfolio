import { SITE_NAME, SITE_URL } from "./app/utils/site";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@nuxt/ui",
    "@nuxtjs/sitemap",
    "@nuxt/content",
    "@nuxt/image",
    "@nuxtjs/i18n",
    "@vueuse/nuxt",
  ],
  site: {
    url: SITE_URL,
    name: SITE_NAME,
  },
  sitemap: {
    sources: ["/api/__sitemap__/urls"],
    exclude: [
      "/id/notes",
      "/id/notes/**",
      "/ja/notes",
      "/ja/notes/**",
      "/dashboard",
      "/id/dashboard",
      "/ja/dashboard",
    ],
  },
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      link: [
        { rel: "icon", type: "image/png", href: "/logo.png" },
        { rel: "apple-touch-icon", href: "/logo.png" },
      ],
    },
  },
  image: {
    // Drive thumbnails redirect to the lh3 host, so both must be allowed.
    domains: ["drive.google.com", "lh3.googleusercontent.com", "placehold.co"],
  },
  content: {
    build: {
      markdown: {
        highlight: {
          theme: {
            default: "github-light",
            dark: "github-dark",
          },
        },
      },
    },
  },
  runtimeConfig: {
    databaseUrl: process.env.DATABASE_URL,
    analyticsSalt: process.env.ANALYTICS_SALT,
    githubToken: process.env.GITHUB_TOKEN,
    githubUsername: process.env.GITHUB_USERNAME || "faridraka",
    public: {
      analyticsEnabled: process.env.NUXT_PUBLIC_ANALYTICS_ENABLED !== "false",
    },
  },
  icon: {
    clientBundle: {
      scan: true,
    },
  },
  i18n: {
    baseUrl: SITE_URL,
    defaultLocale: "en",
    strategy: "prefix_except_default",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "root",
    },
    locales: [
      {
        code: "en",
        language: "en",
        name: "English",
        files: [
          "en/nav.json",
          "en/error.json",
          "en/contact.json",
          "en/services.json",
          "en/about.json",
          "en/dashboard.json",
          "en/achievements.json",
          "en/projects.json",
          "en/home.json",
          "en/notes.json",
        ],
      },
      {
        code: "id",
        language: "id",
        name: "Indonesian",
        files: [
          "id/nav.json",
          "id/error.json",
          "id/contact.json",
          "id/services.json",
          "id/about.json",
          "id/dashboard.json",
          "id/achievements.json",
          "id/projects.json",
          "id/home.json",
          "id/notes.json",
        ],
      },
      {
        code: "ja",
        language: "ja",
        name: "日本語",
        files: [
          "ja/nav.json",
          "ja/error.json",
          "ja/contact.json",
          "ja/services.json",
          "ja/about.json",
          "ja/dashboard.json",
          "ja/achievements.json",
          "ja/projects.json",
          "ja/home.json",
          "ja/notes.json",
        ],
      },
    ],
  },
});
