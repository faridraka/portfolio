<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

// Ignore the props for the example
withDefaults(
  defineProps<{
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
    side?: "left" | "right";
  }>(),
  {
    variant: "sidebar",
    collapsible: "icon",
    side: "left",
  },
);

const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const open = ref(true);
const isMobile = useMediaQuery("(max-width: 1023.98px)");

watch(
  () => route.fullPath,
  () => {
    if (isMobile.value) open.value = false;
  },
);

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: t("Nav.Home"),
    icon: "i-lucide-house",
    to: localePath("/"),
  },
  {
    label: t("Nav.About"),
    icon: "i-lucide-user",
    to: localePath("/about"),
  },
  {
    label: t("Nav.Services"),
    icon: "i-lucide-server",
    to: localePath("/services"),
  },
  {
    label: t("Nav.Projects"),
    icon: "i-lucide-briefcase",
    to: localePath("/projects"),
  },
  {
    label: t("Nav.Notes"),
    icon: "i-lucide-notebook-pen",
    to: localePath("/notes"),
  },
  {
    label: t("Nav.Achievements"),
    icon: "i-lucide-trophy",
    to: localePath("/achievements"),
  },
  {
    label: t("Nav.Dashboard"),
    icon: "i-lucide-layout-dashboard",
    to: localePath("/dashboard"),
  },
  {
    label: t("Nav.Contact"),
    icon: "i-lucide-mail",
    to: localePath("/contact"),
  },
]);
</script>

<template>
  <div
    class="flex flex-1"
    :class="[
      variant === 'inset' && 'bg-neutral-50 dark:bg-neutral-950',
      side === 'right' && 'flex-row-reverse',
    ]"
  >
    <USidebar
      v-model:open="open"
      :variant="variant"
      :collapsible="collapsible"
      :side="side"
      :ui="{
        container: 'h-full',
        gap: 'md:max-lg:hidden',
      }"
    >
      <template #header="{ close }">
        <div class="w-full flex flex-col items-center gap-6 p-6 group relative">
          <UButton
            icon="i-lucide-x"
            color="neutral"
            variant="ghost"
            class="absolute inset-e-0 top-0 lg:hidden"
            :aria-label="t('Nav.CloseNavigation')"
            @click="close"
          />

          <UAvatar
            src="/logo.png"
            class="size-17 bg-transparent drop-shadow-[0_0_2px_var(--color-ui-bg)] transition-all group-hover:drop-shadow-[0_0_2px_var(--color-primary-500)]"
          />
          <UUser
            name="Farid Raka Pratama"
            :description="t('Nav.Tagline')"
            class="text-center"
          />

          <div class="flex items-center justify-center gap-2">
            <UColorModeButton />
            <LanguageButton />
          </div>
        </div>
      </template>

      <UNavigationMenu
        :items="items"
        orientation="vertical"
        variant="link"
        :ui="{
          list: 'flex flex-col gap-1',
          link: 'py-2 px-3 gap-4 overflow-hidden rounded-md aria-[current=page]:text-primary aria-[current=page]:before:bg-primary/5 aria-[current=page]:font-semibold aria-[current=page]:border aria-[current=page]:border-primary/60 hover:text-primary',
          linkLeadingIcon: 'size-4.5 group-hover:text-primary',
          linkTrailingIcon: 'size-4.5',
          root: 'py-6',
        }"
      />

      <template #footer>
        <div class="flex flex-col items-center gap-2 p-2">
          <p class="text-[9px] font-normal text-muted-foreground text-center">
            &copy; 2024 Farid Raka Pratama. {{ t("Nav.Rights") }}
          </p>
        </div>
      </template>
    </USidebar>

    <div
      class="flex-1 min-w-0 flex flex-col overflow-x-clip lg:peer-data-[variant=floating]:my-4 peer-data-[variant=inset]:m-4 lg:peer-data-[variant=inset]:not-peer-data-[collapsible=offcanvas]:ms-0 peer-data-[variant=inset]:rounded-xl peer-data-[variant=inset]:shadow-sm peer-data-[variant=inset]:ring peer-data-[variant=inset]:ring-default bg-default"
    >
      <header
        class="sticky top-0 z-20 flex items-center gap-2 border-b border-default bg-default/90 px-4 py-3 backdrop-blur lg:hidden"
      >
        <UButton
          icon="i-lucide-menu"
          color="neutral"
          variant="ghost"
          :aria-label="t('Nav.OpenNavigation')"
          aria-haspopup="dialog"
          :aria-expanded="open"
          @click="open = true"
        />
      </header>

      <main class="flex-1 px-4 py-8 sm:px-6 md:py-10 lg:px-12 lg:py-16">
        <slot />
      </main>
    </div>
  </div>
</template>
