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
const open = ref(true);
const { items: navigationItems } = useNavigation();

// The sidebar stays the single source of truth for navigation. Mobile and
// tablet render the same destinations through their own presentation.
const items = computed<NavigationMenuItem[]>(() =>
  navigationItems.value.map(({ label, icon, to }) => ({ label, icon, to })),
);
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
            &copy; 2026 Farid Raka Pratama. {{ t("Nav.Rights") }}
          </p>
        </div>
      </template>
    </USidebar>

    <div
      class="flex-1 min-w-0 flex flex-col overflow-x-clip lg:peer-data-[variant=floating]:my-4 peer-data-[variant=inset]:m-4 lg:peer-data-[variant=inset]:not-peer-data-[collapsible=offcanvas]:ms-0 peer-data-[variant=inset]:rounded-xl peer-data-[variant=inset]:shadow-sm peer-data-[variant=inset]:ring peer-data-[variant=inset]:ring-default bg-default"
    >
      <main
        class="flex-1 px-4 pt-[calc(2rem_+_env(safe-area-inset-top))] pb-[calc(6rem_+_env(safe-area-inset-bottom))] sm:px-6 md:pt-[calc(5.5rem_+_env(safe-area-inset-top))] md:pb-[calc(2.5rem_+_env(safe-area-inset-bottom))] lg:px-12 lg:pt-16 lg:pb-16"
      >
        <slot />
      </main>
    </div>
  </div>
</template>
