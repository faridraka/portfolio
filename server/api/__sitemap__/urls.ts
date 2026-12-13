import { queryCollection } from "@nuxt/content/server";
import { getAchievements } from "#shared/data/achievements";
import { getProjects } from "#shared/data/projects";

// Dynamic routes the sitemap module cannot discover on its own.
export default defineSitemapEventHandler(async (event) => {
  const notes = await queryCollection(event, "notes")
    .where("draft", "=", false)
    .all();

  return [
    // `_i18nTransform` expands each path into every locale.
    ...getProjects("en").map((project) => ({
      loc: `/projects/${project.id}`,
      _i18nTransform: true,
    })),
    ...getAchievements("en").map((achievement) => ({
      loc: `/achievements/${achievement.id}`,
      _i18nTransform: true,
    })),
    // English only.
    ...notes.map((note) => ({ loc: note.path, lastmod: note.date })),
  ];
});
