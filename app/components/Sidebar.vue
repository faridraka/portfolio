<script setup lang="ts">
import type { NavigationMenuItem, SidebarProps } from "@nuxt/ui";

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
const open = ref(true);

const isTablet = useMediaQuery("(min-width: 768px) and (max-width: 1023px)");
watch(
  isTablet,
  (tablet) => {
    if (tablet) open.value = false;
  },
  { immediate: true },
);

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: t("Nav.Home"),
    icon: "i-lucide-house",
    to: "/",
  },
  {
    label: t("Nav.About"),
    icon: "i-lucide-user",
    to: "/about",
  },
  {
    label: t("Nav.Services"),
    icon: "i-lucide-server",
    to: "/services",
  },
  {
    label: t("Nav.Projects"),
    icon: "i-lucide-briefcase",
    to: "/projects",
  },
  {
    label: t("Nav.Achievements"),
    icon: "i-lucide-trophy",
    to: "/achievements",
  },
  {
    label: t("Nav.Dashboard"),
    icon: "i-lucide-layout-dashboard",
    to: "/dashboard",
  },
  {
    label: t("Nav.Contact"),
    icon: "i-lucide-mail",
    to: "/contact",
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
      <template #header>
        <div class="w-full flex flex-col items-center gap-6 p-6 group">
          <UAvatar
            src="https://placehold.co/600x400"
            class="size-17 p-1 border-2 border-gray-300 dark:border-gray-600 group-hover:border-primary/80 transition-colors ease-in"
          />
          <UUser
            name="Farid Raka Pratama"
            description="Software Engineer | IT Enthusiast"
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
            &copy; 2024 Farid Raka Pratama. All rights reserved.
          </p>
        </div>
      </template>
    </USidebar>

    <div
      class="flex-1 flex flex-col overflow-hidden lg:peer-data-[variant=floating]:my-4 peer-data-[variant=inset]:m-4 lg:peer-data-[variant=inset]:not-peer-data-[collapsible=offcanvas]:ms-0 peer-data-[variant=inset]:rounded-xl peer-data-[variant=inset]:shadow-sm peer-data-[variant=inset]:ring peer-data-[variant=inset]:ring-default bg-default"
    >
      <div class="flex-1 py-16 px-12">
        <slot />
      </div>
    </div>
  </div>
</template>
