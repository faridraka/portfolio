<script setup lang="ts">
import gsap from "gsap";

interface ContactCard {
  id: string;
  title: string;
  desc: string;
  btn?: string;
  icon: string;
  url: string;
  gradient: string;
  accent: string;
  glow: string;
}

const { t, locale } = useI18n();
const head = useLocaleHead({ dir: false, seo: true });

useSeoMeta({
  title: () => t("Contact.Seo.Title"),
  description: () => t("Contact.Seo.Description"),
  ogTitle: () => t("Contact.Seo.Title"),
  ogDescription: () => t("Contact.Seo.Description"),
  ogType: "website",
  ogLocale: () => locale.value,
  twitterCard: "summary_large_image",
  twitterTitle: () => t("Contact.Seo.Title"),
  twitterDescription: () => t("Contact.Seo.Description"),
});

useHead({
  htmlAttrs: { lang: () => head.value.htmlAttrs?.lang as string },
  link: () => head.value.link ?? [],
  meta: () => head.value.meta ?? [],
  script: import.meta.server
    ? [
        {
          key: "contact-entrance",
          tagPosition: "head",
          innerHTML:
            "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('contact-entrance')}",
        },
      ]
    : [],
});

const emailCard = computed<ContactCard>(() => ({
  id: "email",
  title: t("Contact.Email.Title"),
  desc: t("Contact.Email.Desc"),
  btn: t("Contact.Email.Btn"),
  icon: "i-simple-icons:gmail",
  url: "mailto:faridraka.work@gmail.com",
  gradient: "from-red-900/80 via-red-800/70 to-red-600/80",
  accent: "rgba(239, 68, 68, 0.55)",
  glow: "rgba(255, 255, 255, 0.18)",
}));

const socialCards = computed<ContactCard[]>(() => [
  {
    id: "ig",
    title: "Instagram",
    desc: t("Contact.Cards.ig.Desc"),
    icon: "i-simple-icons:instagram",
    url: "https://instagram.com/fridrkaa",
    gradient: "from-purple-900/80 via-pink-900/80 to-orange-900/80",
    accent: "rgba(236, 72, 153, 0.5)",
    glow: "rgba(255, 255, 255, 0.1)",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    desc: t("Contact.Cards.linkedin.Desc"),
    icon: "i-simple-icons:linkedin",
    url: "https://linkedin.com/in/faridraka",
    gradient: "from-blue-900/80 to-blue-600/80",
    accent: "rgba(59, 130, 246, 0.5)",
    glow: "rgba(255, 255, 255, 0.1)",
  },
  {
    id: "upwork",
    title: "Upwork",
    desc: t("Contact.Cards.upwork.Desc"),
    icon: "i-simple-icons:upwork",
    url: "https://upwork.com/freelancers/~01e6d38658d44b9bbf",
    gradient: "from-green-900/80 to-lime-600/80",
    accent: "rgba(20, 168, 0, 0.5)",
    glow: "rgba(255, 255, 255, 0.1)",
  },
  {
    id: "github",
    title: "GitHub",
    desc: t("Contact.Cards.github.Desc"),
    icon: "i-simple-icons:github",
    url: "https://github.com/faridraka",
    gradient: "from-zinc-800 to-black",
    accent: "rgba(161, 161, 170, 0.5)",
    glow: "rgba(255, 255, 255, 0.1)",
  },
  {
    id: "wa",
    title: "WhatsApp",
    desc: t("Contact.Cards.wa.Desc"),
    icon: "i-simple-icons:whatsapp",
    url: "https://wa.me/6282299402705",
    gradient: "from-emerald-900/80 to-green-600/80",
    accent: "rgba(16, 185, 129, 0.5)",
    glow: "rgba(255, 255, 255, 0.1)",
  },
]);

const root = useTemplateRef<HTMLElement>("root");
let mm: ReturnType<typeof gsap.matchMedia> | undefined;

onMounted(() => {
  const rootEl = root.value;
  if (!rootEl) return;

  mm = gsap.matchMedia();

  mm.add(
    "(prefers-reduced-motion: no-preference)",
    () => {
      const cleanups: Array<() => void> = [];

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from('[data-reveal="header"]', { autoAlpha: 0, y: 18, duration: 0.7 })
        .from(
          "[data-card]",
          { autoAlpha: 0, y: 26, duration: 0.75, stagger: 0.08 },
          "-=0.45",
        );

      gsap.utils.toArray<HTMLElement>("[data-card]", rootEl).forEach((card) => {
        const lift = card.dataset.lift === "true";
        const gradient = card.querySelector<HTMLElement>(".card-gradient");
        const shine = card.querySelector<HTMLElement>(".card-shine");
        const icon = card.querySelector<HTMLElement>(".card-icon");
        const arrow = card.querySelector<HTMLElement>(".card-arrow");
        const title = card.querySelector<HTMLElement>(".card-title");
        const desc = card.querySelector<HTMLElement>(".card-desc");

        const hover = gsap.timeline({
          paused: true,
          defaults: { duration: 0.35, ease: "power2.out" },
        });

        if (gradient) hover.to(gradient, { autoAlpha: 1 }, 0);

        hover.to(
          card,
          {
            borderColor: card.dataset.accent,
            ...(lift ? { y: -4 } : {}),
          },
          0,
        );

        const isEmail = card.dataset.accent === emailCard.value.accent;

        if (icon)
          hover.to(
            icon,
            { scale: 1.12, ...(isEmail ? {} : { color: "#ffffff" }) },
            0,
          );
        if (arrow)
          hover.to(
            arrow,
            {
              x: 3,
              y: -3,
              opacity: 1,
              ...(isEmail ? {} : { color: "#ffffff" }),
            },
            0,
          );
        if (title) hover.to(title, { color: "#ffffff" }, 0);
        if (desc) hover.to(desc, { color: "rgba(255, 255, 255, 0.85)" }, 0);

        if (shine) gsap.set(shine, { autoAlpha: 0, skewX: -15 }); // Contact: -12

        const playShine = () => {
          if (!shine) return;
          gsap.fromTo(
            shine,
            { x: -shine.offsetWidth * 1.5, autoAlpha: 1 },
            {
              x: card.offsetWidth + shine.offsetWidth,
              autoAlpha: 1,
              duration: 0.8, // Contact: 1
              ease: "power2.inOut",
              overwrite: true,
              onComplete: () => {
                gsap.set(shine, { autoAlpha: 0 });
              },
            },
          );
        };

        const enter = () => {
          if (hover.progress() === 0) hover.invalidate();
          hover.play();
          playShine();
        };
        const leave = () => hover.reverse();

        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);
        card.addEventListener("focusin", enter);
        card.addEventListener("focusout", leave);

        cleanups.push(() => {
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
          card.removeEventListener("focusin", enter);
          card.removeEventListener("focusout", leave);
          hover.kill();
          if (shine) gsap.killTweensOf(shine);
        });
      });

      return () => cleanups.forEach((fn) => fn());
    },
    rootEl,
  );

  document.documentElement.classList.remove("contact-entrance");
});

onBeforeUnmount(() => {
  mm?.revert();
  document.documentElement.classList.remove("contact-entrance");
});

definePageMeta({ key: "contact" });
</script>

<template>
  <div ref="root" class="w-full space-y-8 pb-20">
    <div data-reveal="header">
      <Header
        :title="t('Contact.Title')"
        :description="t('Contact.Description')"
        icon="i-lucide-mail"
        size="page"
      />
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <CardSpotlight
        :color="emailCard.glow"
        data-card
        :data-accent="emailCard.accent"
        class="group row-span-2 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 md:col-span-2 dark:border-white/5 dark:bg-zinc-900/50"
      >
        <a
          :href="emailCard.url"
          class="absolute inset-0 z-30"
          :aria-label="emailCard.title"
        ></a>

        <div
          class="card-shine pointer-events-none absolute top-0 left-0 z-10 h-full w-1/2 bg-linear-to-r from-transparent to-white/20"
          aria-hidden="true"
        />

        <div
          class="card-gradient absolute inset-0 bg-linear-to-br opacity-0"
          :class="emailCard.gradient"
          aria-hidden="true"
        />

        <div
          class="relative z-20 flex h-full min-h-60 flex-col justify-between p-5 sm:min-h-80 sm:p-8 md:p-10"
        >
          <div class="flex items-start justify-between">
            <div
              class="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              <UIcon
                :name="emailCard.icon"
                class="card-icon size-8 text-zinc-900 dark:text-white"
              />
            </div>
            <div
              class="flex size-12 items-center justify-center rounded-full bg-white text-black shadow-sm dark:bg-white/10 dark:text-white"
            >
              <UIcon name="i-lucide-arrow-up-right" class="card-arrow size-5" />
            </div>
          </div>

          <div class="mt-8 space-y-6">
            <div>
              <h3
                class="card-title mb-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl md:text-4xl dark:text-white"
              >
                {{ emailCard.title }}
              </h3>
              <p
                class="card-desc max-w-md text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
              >
                {{ emailCard.desc }}
              </p>
            </div>

            <div
              class="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg dark:bg-white dark:text-black"
            >
              <UIcon name="i-lucide-send" class="size-4" />
              <span>{{ emailCard.btn }}</span>
            </div>
          </div>
        </div>
      </CardSpotlight>

      <CardSpotlight
        v-for="item in socialCards"
        :key="item.id"
        :color="item.glow"
        data-card
        data-lift="true"
        :data-accent="item.accent"
        class="group overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 dark:border-white/5 dark:bg-zinc-900/50"
      >
        <a
          :href="item.url"
          target="_blank"
          rel="noopener noreferrer"
          class="absolute inset-0 z-30"
          :aria-label="item.title"
        ></a>

        <div
          class="card-gradient absolute inset-0 bg-linear-to-br opacity-0"
          :class="item.gradient"
          aria-hidden="true"
        />

        <div
          class="relative z-20 flex h-full min-h-45 flex-col justify-between p-6"
        >
          <div class="mb-4 flex items-start justify-between">
            <UIcon :name="item.icon" class="card-icon size-7 text-zinc-500" />
            <UIcon
              name="i-lucide-arrow-up-right"
              class="card-arrow size-4.5 text-zinc-400 opacity-50"
            />
          </div>

          <div>
            <h3
              class="card-title mb-1 text-lg font-bold text-zinc-900 dark:text-white"
            >
              {{ item.title }}
            </h3>
            <p
              class="card-desc line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400"
            >
              {{ item.desc }}
            </p>
          </div>
        </div>
      </CardSpotlight>
    </div>
  </div>
</template>

<style scoped>
:global(html.contact-entrance [data-card]),
:global(html.contact-entrance [data-reveal="header"]) {
  opacity: 0;
}
</style>
