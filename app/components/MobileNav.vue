<script setup lang="ts">
const { t } = useI18n();
const { primaryItems, secondaryItems, isActive } = useNavigation();

const moreOpen = ref(false);
const moreButton = useTemplateRef<HTMLButtonElement>("moreButton");

// The slideover renders in a portal, so hiding the dock with `md:hidden`
// leaves an already-open sheet floating over the desktop layout. Close it as
// soon as the dock is no longer the active presentation.
const isTabletOrUp = useMediaQuery("(min-width: 768px)");

watch(isTabletOrUp, (value) => {
  if (value) moreOpen.value = false;
});

function restoreMoreFocus() {
  // Skip when the resize (not a user action) closed the sheet: the dock is
  // hidden at that point, and focusing a hidden button would steal focus.
  if (isTabletOrUp.value) return;
  nextTick(() => moreButton.value?.focus({ preventScroll: true }));
}

const moreActive = computed(() =>
  secondaryItems.value.some((item) => isActive(item)),
);

const idleItemClass =
  "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100";

const activeItemClass = "bg-primary/10 text-primary";

const itemClass =
  "relative flex min-h-12 min-w-11 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1.5 text-[10px] leading-none font-medium tracking-tight transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-reduce:transition-none dark:focus-visible:ring-offset-zinc-950";
</script>

<template>
  <nav
    class="fixed inset-x-0 bottom-[calc(0.75rem_+_env(safe-area-inset-bottom))] z-40 flex justify-center px-4 md:hidden"
    :aria-label="t('Nav.MainNavigation')"
  >
    <div
      class="flex w-full max-w-md items-center gap-1 rounded-full border border-zinc-200/80 bg-white/85 p-1.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.28)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/70 dark:border-white/10 dark:bg-zinc-950/85 dark:shadow-[0_16px_50px_-12px_rgba(0,0,0,0.8)] dark:supports-[backdrop-filter]:bg-zinc-950/70"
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
          <UIcon :name="item.icon" class="size-5 shrink-0" aria-hidden="true" />
          <span class="max-w-full truncate">{{ item.label }}</span>
        </a>
      </NuxtLink>

      <button
        ref="moreButton"
        type="button"
        :class="[itemClass, moreActive ? activeItemClass : idleItemClass]"
        :aria-label="t('Nav.More')"
        aria-haspopup="dialog"
        :aria-expanded="moreOpen"
        @click="moreOpen = true"
      >
        <UIcon
          name="i-lucide-ellipsis"
          class="size-5 shrink-0"
          aria-hidden="true"
        />
        <span>{{ t("Nav.More") }}</span>
      </button>
    </div>
  </nav>

  <USlideover
    v-model:open="moreOpen"
    side="bottom"
    :inset="true"
    :title="t('Nav.MoreMenu')"
    :description="t('Nav.MoreMenuDescription')"
    :close="{ color: 'neutral', variant: 'ghost' }"
    :ui="{
      overlay: 'bg-black/50 backdrop-blur-[2px]',
      content:
        'max-h-[min(78dvh,34rem)] rounded-2xl border border-default bg-default/95 shadow-2xl backdrop-blur-xl',
      header: 'px-5 pt-4 pr-12 pb-2',
      title: 'text-base font-semibold',
      description: 'text-xs',
      body: 'overflow-y-auto px-3 pb-[calc(1rem_+_env(safe-area-inset-bottom))]',
    }"
    @after:leave="restoreMoreFocus"
  >
    <template #body>
      <nav :aria-label="t('Nav.MoreMenu')" class="space-y-1">
        <NuxtLink
          v-for="item in secondaryItems"
          :key="item.key"
          v-slot="{ href: linkHref, navigate }"
          :to="item.to"
          custom
        >
          <a
            :href="linkHref ?? item.to"
            class="group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-inset motion-reduce:transition-none"
            :class="
              isActive(item)
                ? 'bg-primary/5 text-primary dark:text-primary-400'
                : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-200 dark:hover:bg-white/5 dark:hover:text-white'
            "
            :aria-current="isActive(item) ? 'page' : undefined"
            @click="moreOpen = false; navigate($event)"
          >
            <span
              class="flex size-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 motion-reduce:transition-none"
              :class="
                isActive(item)
                  ? 'border-primary/25 bg-primary/10 text-primary'
                  : 'border-zinc-200 bg-white text-zinc-500 group-hover:text-primary dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400'
              "
            >
              <UIcon :name="item.icon" class="size-4" aria-hidden="true" />
            </span>

            <span class="flex-1">{{ item.label }}</span>

            <UIcon
              name="i-lucide-chevron-right"
              class="size-4 shrink-0 text-zinc-300 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none dark:text-zinc-600"
              aria-hidden="true"
            />
          </a>
        </NuxtLink>
      </nav>

      <div
        class="mt-4 space-y-1 border-t border-zinc-200 pt-3 dark:border-white/10"
      >
        <p
          class="px-3 pb-1.5 text-[10px] font-semibold tracking-[0.16em] text-zinc-400 uppercase dark:text-zinc-500"
        >
          {{ t("Nav.Preferences") }}
        </p>

        <div class="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2">
          <span
            class="flex size-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400"
          >
            <UIcon
              name="i-lucide-sun-moon"
              class="size-4"
              aria-hidden="true"
            />
          </span>
          <span class="flex-1 text-sm font-medium">{{
            t("Nav.Appearance")
          }}</span>
          <UColorModeButton />
        </div>

        <div class="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2">
          <span
            class="flex size-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400"
          >
            <UIcon
              name="i-lucide-languages"
              class="size-4"
              aria-hidden="true"
            />
          </span>
          <span class="flex-1 text-sm font-medium">{{ t("Nav.Language") }}</span>
          <LanguageButton />
        </div>
      </div>
    </template>
  </USlideover>
</template>
