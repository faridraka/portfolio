export type NavKey =
  | "home"
  | "about"
  | "services"
  | "projects"
  | "notes"
  | "achievements"
  | "dashboard"
  | "contact";

export interface NavDestination {
  key: NavKey;
  label: string;
  icon: string;
  to: string;
}

/**
 * The sidebar order is the single source of truth. The first four
 * destinations stay visible in the mobile dock and tablet bar; the rest live
 * behind the "More" menu.
 */
export const primaryNavKeys: NavKey[] = [
  "home",
  "about",
  "services",
  "projects",
];

/** Removes the locale prefix so active matching works on every locale. */
export function normalizeNavPath(path: string) {
  const stripped = path.replace(/^\/(id|ja)(?=\/|$)/, "").replace(/\/+$/, "");
  return stripped || "/";
}

export function isNavDestinationActive(
  item: Pick<NavDestination, "to">,
  currentPath: string,
) {
  const target = normalizeNavPath(item.to);

  if (target === "/") return currentPath === "/";

  return currentPath === target || currentPath.startsWith(`${target}/`);
}

export function useNavigation() {
  const { t } = useI18n();
  const localePath = useLocalePath();
  const route = useRoute();

  const items = computed<NavDestination[]>(() => [
    {
      key: "home",
      label: t("Nav.Home"),
      icon: "i-lucide-house",
      to: localePath("/"),
    },
    {
      key: "about",
      label: t("Nav.About"),
      icon: "i-lucide-user",
      to: localePath("/about"),
    },
    {
      key: "services",
      label: t("Nav.Services"),
      icon: "i-lucide-server",
      to: localePath("/services"),
    },
    {
      key: "projects",
      label: t("Nav.Projects"),
      icon: "i-lucide-briefcase",
      to: localePath("/projects"),
    },
    {
      key: "notes",
      label: t("Nav.Notes"),
      icon: "i-lucide-notebook-pen",
      to: localePath("/notes"),
    },
    {
      key: "achievements",
      label: t("Nav.Achievements"),
      icon: "i-lucide-trophy",
      to: localePath("/achievements"),
    },
    {
      key: "dashboard",
      label: t("Nav.Dashboard"),
      icon: "i-lucide-layout-dashboard",
      to: localePath("/dashboard"),
    },
    {
      key: "contact",
      label: t("Nav.Contact"),
      icon: "i-lucide-mail",
      to: localePath("/contact"),
    },
  ]);

  const currentPath = computed(() => normalizeNavPath(route.path));

  const primaryItems = computed(() =>
    items.value.filter((item) => primaryNavKeys.includes(item.key)),
  );

  const secondaryItems = computed(() =>
    items.value.filter((item) => !primaryNavKeys.includes(item.key)),
  );

  const activeKey = computed<NavKey | null>(
    () =>
      items.value.find((item) =>
        isNavDestinationActive(item, currentPath.value),
      )?.key ?? null,
  );

  function isActive(item: NavDestination) {
    return item.key === activeKey.value;
  }

  return {
    items,
    primaryItems,
    secondaryItems,
    currentPath,
    activeKey,
    isActive,
  };
}
