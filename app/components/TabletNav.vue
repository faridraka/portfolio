<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

const { t } = useI18n();
const { primaryItems, secondaryItems, isActive } = useNavigation();

// The dropdown content is teleported outside the wrapper, so `lg:hidden`
// cannot hide an open menu. Close it whenever the tablet bar is invisible.
const isTabletOrUp = useMediaQuery("(min-width: 768px)");
const isDesktop = useMediaQuery("(min-width: 1024px)");
const isTabletLayout = computed(() => isTabletOrUp.value && !isDesktop.value);

const dropdownOpen = ref(false);

watch(isTabletLayout, (value) => {
  if (!value) dropdownOpen.value = false;
});

const moreActive = computed(() =>
  secondaryItems.value.some((item) => isActive(item)),
);

const moreItems = computed<DropdownMenuItem[]>(() =>
  secondaryItems.value.map((item) => ({
    label: item.label,
    icon: item.icon,
    to: item.to,
    class: isActive(item) ? "text-primary font-semibold" : undefined,
  })),
);

const idleItemClass =
  "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100";

const activeItemClass = "bg-primary/10 text-primary";

const itemClass =
  "flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[11px] leading-none font-medium tracking-tight transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-reduce:transition-none dark:focus-visible:ring-offset-zinc-950";
</script>

<template>
  <div
    class="fixed inset-x-0 top-[calc(0.75rem_+_env(safe-area-inset-top))] z-40 hidden justify-center px-4 md:flex lg:hidden"
  >
    <div
      class="flex max-w-full items-center gap-1 rounded-full border border-zinc-200/80 bg-white/85 p-1 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.28)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/70 dark:border-white/10 dark:bg-zinc-950/85 dark:shadow-[0_16px_50px_-12px_rgba(0,0,0,0.8)] dark:supports-[backdrop-filter]:bg-zinc-950/70"
    >
      <nav
        class="flex min-w-0 items-center gap-0.5"
        :aria-label="t('Nav.MainNavigation')"
      >
        <NuxtLink
          v-for="item in primaryItems"
          :key="item.key"
          v-slot="{ href: linkHref, navigate }"
          :to="item.to"
          custom
        >
          <a
            :href="linkHref ?? item.to"
            :class="[itemClass, isActive(item) ? activeItemClass : idleItemClass]"
            :aria-current="isActive(item) ? 'page' : undefined"
            @click="navigate"
          >
            <UIcon
              :name="item.icon"
              class="size-4 shrink-0"
              aria-hidden="true"
            />
            <span class="truncate">{{ item.label }}</span>
          </a>
        </NuxtLink>
      </nav>

      <span
        class="mx-1 h-6 w-px shrink-0 bg-zinc-200 dark:bg-white/10"
        aria-hidden="true"
      />

      <UDropdownMenu
        v-model:open="dropdownOpen"
        :items="moreItems"
        :content="{ align: 'end' }"
      >
        <UButton
          icon="i-lucide-ellipsis"
          color="neutral"
          variant="ghost"
          size="md"
          square
          :class="moreActive ? activeItemClass : 'text-zinc-500'"
          :aria-label="t('Nav.More')"
        />
      </UDropdownMenu>

      <UColorModeButton size="md" />
      <LanguageButton size="md" />
    </div>
  </div>
</template>
