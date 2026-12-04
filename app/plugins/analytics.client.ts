export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();

  if (!config.public.analyticsEnabled) return;
  if (
    navigator.doNotTrack === "1" ||
    window.localStorage.getItem("analytics-opt-out") === "1"
  ) {
    return;
  }

  const route = useRoute();
  const router = useRouter();
  const lastTracked = new Map<string, number>();

  function track(path: string) {
    if (!path || path.startsWith("/dashboard") || path.startsWith("/api")) {
      return;
    }

    const now = Date.now();

    if (now - (lastTracked.get(path) ?? 0) < 5_000) return;
    lastTracked.set(path, now);

    window.setTimeout(() => {
      $fetch("/api/analytics/visit", {
        method: "POST",
        body: {
          path,
          referrer: document.referrer || undefined,
        },
      }).catch(() => {
        // Analytics must never break navigation.
      });
    }, 400);
  }

  nuxtApp.hook("app:mounted", () => track(route.path));

  router.afterEach((to, from) => {
    if (to.path !== from.path) track(to.path);
  });
});
