<script setup lang="ts">
import gsap from "gsap";
import { getProjects } from "#shared/data/projects";
import { usePageSeo } from "~/composables/usePageSeo";

const { t, locale } = useI18n();
const localePath = useLocalePath();

const projects = computed(() => getProjects(locale.value));

const searchQuery = ref("");
const selectedRole = ref("all");
const isFilterOpen = ref(false);

const root = useTemplateRef<HTMLElement>("root");
const gridRef = useTemplateRef<HTMLElement>("gridRef");
const filterRef = useTemplateRef<HTMLElement>("filterRef");

const roles = computed(() => {
  const unique = new Set(projects.value.map((item) => item.role));
  return ["all", ...unique];
});

const filtered = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();

  return projects.value.filter((item) => {
    const matchesRole =
      selectedRole.value === "all" || item.role === selectedRole.value;

    if (!matchesRole) return false;
    if (!query) return true;

    const haystack = [
      item.title,
      item.shortDescription,
      item.overview,
      roleLabel(item.role),
      ...item.techStack,
      ...item.whatIDid,
      ...item.outcomes,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
});

function roleLabel(role: string) {
  return t(`Projects.Roles.${role}`);
}

function toggleFilter() {
  isFilterOpen.value = !isFilterOpen.value;
}

function selectRole(role: string) {
  selectedRole.value = role;
  isFilterOpen.value = false;
}

function clearFilters() {
  searchQuery.value = "";
  selectedRole.value = "all";
}

function onClickOutside(event: MouseEvent) {
  if (!filterRef.value) return;
  if (!filterRef.value.contains(event.target as Node)) {
    isFilterOpen.value = false;
  }
}

usePageSeo("Projects");

let mm: ReturnType<typeof gsap.matchMedia> | undefined;
let mounted = false;

function animateCards() {
  const grid = gridRef.value;
  if (!grid) return;

  const cards = grid.querySelectorAll<HTMLElement>("[data-project]");
  if (!cards.length) return;

  gsap.fromTo(
    cards,
    { autoAlpha: 0, y: 40, scale: 0.95 },
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.7,
      stagger: 0.06,
      ease: "power3.out",
      clearProps: "transform,opacity,visibility",
    },
  );
}

onMounted(() => {
  mounted = true;
  document.addEventListener("mousedown", onClickOutside);

  const rootEl = root.value;
  if (!rootEl) return;

  mm = gsap.matchMedia();

  mm.add(
    "(prefers-reduced-motion: no-preference)",
    () => {
      gsap.from('[data-reveal="header"]', {
        autoAlpha: 0,
        y: 18,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
      });

      animateCards();
    },
    rootEl,
  );
});

onBeforeUnmount(() => {
  mounted = false;
  document.removeEventListener("mousedown", onClickOutside);
  mm?.revert();
});

watch([searchQuery, selectedRole], async () => {
  if (!mounted) return;
  await nextTick();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  animateCards();
});

definePageMeta({
  key: "projects",
  scrollToTop: (to, from) =>
    String(to.name).split("___")[0] !== String(from.name).split("___")[0],
});
</script>

<template>
  <div ref="root" class="min-h-[101vh] w-full pt-4 pb-20">
    <div class="space-y-10">
      <div data-reveal="header" class="relative z-40">
        <Header
          :title="t('Projects.Title')"
          :description="t('Projects.Description')"
          icon="i-lucide-briefcase"
          size="page"
        >
          <template #actions>
            <div
              class="relative z-20 flex w-full flex-row items-center gap-2 sm:w-auto"
            >
              <div class="group relative flex-1 sm:w-48 sm:flex-none lg:w-72">
                <UIcon
                  name="i-lucide-search"
                  class="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-zinc-400 transition-colors group-focus-within:text-primary"
                />
                <input
                  v-model="searchQuery"
                  type="search"
                  :placeholder="t('Projects.SearchPlaceholder')"
                  :aria-label="t('Projects.SearchPlaceholder')"
                  class="h-10 w-full rounded-xl border border-zinc-200 bg-zinc-100 pr-3 pl-9 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-primary/50 focus:ring-2 focus:ring-primary/15 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                />
              </div>

              <div ref="filterRef" class="relative shrink-0">
                <button
                  type="button"
                  class="flex h-10 items-center justify-between gap-2 rounded-xl border px-3 text-sm font-medium transition-all md:px-4"
                  :class="
                    isFilterOpen || selectedRole !== 'all'
                      ? 'border-primary/50 bg-white text-primary shadow-sm dark:bg-zinc-800 dark:text-primary-400'
                      : 'border-zinc-200 bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  "
                  :aria-label="
                    selectedRole === 'all'
                      ? t('Projects.Filter')
                      : roleLabel(selectedRole)
                  "
                  :aria-expanded="isFilterOpen"
                  aria-haspopup="listbox"
                  @click="toggleFilter"
                  @keydown.esc="isFilterOpen = false"
                >
                  <span class="flex items-center gap-2">
                    <UIcon name="i-lucide-list-filter" class="size-4" />
                    <span
                      class="hidden max-w-20 truncate lg:inline lg:max-w-none"
                    >
                      {{
                        selectedRole === "all"
                          ? t("Projects.Filter")
                          : roleLabel(selectedRole)
                      }}
                    </span>
                  </span>
                  <UIcon
                    name="i-lucide-chevron-down"
                    class="size-3.5 transition-transform duration-200"
                    :class="{ 'rotate-180': isFilterOpen }"
                  />
                </button>

                <Transition
                  enter-active-class="transition duration-150 ease-out motion-reduce:transition-none"
                  enter-from-class="opacity-0 -translate-y-1"
                  enter-to-class="opacity-100 translate-y-0"
                  leave-active-class="transition duration-100 ease-in motion-reduce:transition-none"
                  leave-from-class="opacity-100 translate-y-0"
                  leave-to-class="opacity-0 -translate-y-1"
                >
                  <div
                    v-if="isFilterOpen"
                    class="absolute top-full right-0 z-50 mt-2 w-48 overflow-hidden rounded-xl border border-zinc-200 bg-white p-1 shadow-xl dark:border-zinc-800 dark:bg-[#121212]"
                    role="listbox"
                    :aria-label="t('Projects.Filter')"
                  >
                    <button
                      v-for="role in roles"
                      :key="role"
                      type="button"
                      role="option"
                      :aria-selected="selectedRole === role"
                      class="flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-sm transition-colors"
                      :class="
                        selectedRole === role
                          ? 'bg-primary/10 font-medium text-primary dark:text-primary-400'
                          : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
                      "
                      @click="selectRole(role)"
                    >
                      {{
                        role === "all"
                          ? t("Projects.All")
                          : roleLabel(role)
                      }}
                      <UIcon
                        v-if="selectedRole === role"
                        name="i-lucide-check"
                        class="size-3.5"
                      />
                    </button>
                  </div>
                </Transition>
              </div>
            </div>
          </template>
        </Header>
      </div>

      <div
        v-if="filtered.length === 0"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 py-20 text-center dark:border-zinc-800 dark:bg-zinc-900/20"
      >
        <div
          class="mb-3 flex size-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-400 dark:bg-zinc-900"
        >
          <UIcon name="i-lucide-search" class="size-5" />
        </div>
        <h2 class="text-sm font-medium text-zinc-900 dark:text-white">
          {{ t("Projects.NoResults") }}
        </h2>
        <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          {{ t("Projects.NoResultsDescription") }}
        </p>
        <button
          type="button"
          class="mt-3 text-xs font-bold text-primary hover:underline"
          @click="clearFilters"
        >
          {{ t("Projects.ClearFilters") }}
        </button>
      </div>

      <div
        v-else
        ref="gridRef"
        class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
      >
        <CardSpotlight
          v-for="item in filtered"
          :key="item.id"
          :color="'rgba(237, 33, 0, 0.08)'"
          :size="300"
          data-project
          class="group relative h-full overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-zinc-800 dark:bg-[#121212]"
        >
          <NuxtLink
            :to="localePath(`/projects/${item.id}`)"
            class="absolute inset-0 z-30 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            :aria-label="`${t('Projects.ViewDetail')}: ${item.title}`"
          />

          <div class="pointer-events-none relative z-20 flex h-full flex-col">
            <div
              class="relative w-full overflow-hidden bg-zinc-100 dark:bg-black/30"
            >
              <NuxtImg
                v-if="item.images.length"
                :src="item.images[0]?.src"
                :alt="
                  t('Projects.Detail.ImageAlt', {
                    name: item.title,
                    index: 1,
                  })
                "
                width="1280"
                height="720"
                sizes="100vw sm:50vw lg:33vw xl:400px 2xl:440px"
                format="webp"
                loading="lazy"
                decoding="async"
                class="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />

              <div
                v-else
                class="flex aspect-video w-full items-center justify-center text-zinc-400"
              >
                <UIcon :name="item.icon" class="size-10" />
              </div>

              <div
                class="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
              >
                <span
                  class="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-zinc-900 shadow-sm dark:bg-zinc-900/95 dark:text-white"
                >
                  <UIcon name="i-lucide-maximize-2" class="size-3.5" />
                  {{ t("Projects.ViewDetail") }}
                </span>
              </div>
            </div>

            <div class="flex flex-1 flex-col p-4 sm:p-5">
              <div class="mb-3 flex items-center gap-2">
                <span
                  class="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-primary uppercase"
                >
                  <UIcon :name="item.icon" class="size-3" />
                  {{ roleLabel(item.role) }}
                </span>
              </div>

              <h2
                class="mb-1.5 text-base leading-tight font-bold text-zinc-900 transition-colors duration-300 group-hover:text-primary sm:text-lg dark:text-white"
              >
                {{ item.title }}
              </h2>

              <p
                class="mb-4 line-clamp-2 text-xs leading-relaxed text-zinc-500 sm:text-sm dark:text-zinc-400"
              >
                {{ item.shortDescription }}
              </p>

              <div class="mb-4 flex flex-wrap gap-1.5">
                <span
                  v-for="tech in item.techStack.slice(0, 3)"
                  :key="tech"
                  class="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {{ tech }}
                </span>
                <span
                  v-if="item.techStack.length > 3"
                  class="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                >
                  +{{ item.techStack.length - 3 }}
                </span>
              </div>

              <div
                class="mt-auto flex items-center justify-between border-t border-zinc-100 pt-4 text-xs dark:border-zinc-800"
              >
                <div class="flex flex-col">
                  <span
                    class="text-[10px] tracking-wide text-zinc-400 uppercase"
                  >
                    {{ t("Projects.Year") }}
                  </span>
                  <time
                    :datetime="item.year"
                    class="font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    {{ item.year }}
                  </time>
                </div>
                <span
                  class="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-primary"
                >
                  <UIcon name="i-lucide-arrow-up-right" class="size-3" />
                  <span class="text-[10px] font-bold">
                    {{ t("Projects.ViewDetail") }}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div
            class="absolute bottom-0 left-0 z-20 h-0.5 w-0 bg-linear-to-r from-transparent via-primary to-transparent opacity-80 transition-all duration-700 group-hover:w-full"
            aria-hidden="true"
          />
        </CardSpotlight>
      </div>
    </div>
  </div>
</template>
