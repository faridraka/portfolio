import { defineCollection, defineContentConfig } from "@nuxt/content";
import { z } from "zod";

export default defineContentConfig({
  collections: {
    notes: defineCollection({
      type: "page",
      source: "notes/**/*.md",
      schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.date(),
        tag: z.enum(["devlog", "blog"]),
        draft: z.boolean().default(false),
      }),
    }),
  },
});
