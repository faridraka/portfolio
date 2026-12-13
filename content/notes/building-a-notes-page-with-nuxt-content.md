---
title: "Building a Notes Page with Nuxt Content"
description: "A look at the process of adding devlogs and blog posts to my portfolio, from collection schemas to Markdown rendering."
date: 2026-12-10
tag: devlog
draft: false
---

## Why Nuxt Content

I wanted to write devlogs and blog posts directly in my repository without relying on an external database or CMS. Nuxt Content reads Markdown files and makes them available as queryable collections, keeping the workflow simple: write a file, commit, and deploy.

The collection is defined in `content.config.ts`:

```ts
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
```

## Fetching the List of Posts

The listing page simply queries the `notes` collection and sorts posts by the most recent date. Draft posts are filtered out in production, while remaining visible during development for easier testing.

```ts
const notes = await queryCollection("notes")
  .where("draft", "=", false)
  .order("date", "DESC")
  .all();
```

## Rendering Content

For individual post pages, `ContentRenderer` transforms Markdown into HTML. Code blocks are handled by Shiki, so syntax highlighting follows the light and dark themes already configured in the project.

```vue
<template>
  <ContentRenderer v-if="note" :value="note" prose />
</template>
```

## What's Next

The most important part isn't the feature itself, but building a writing habit. I'll start with small notes: bugs I've fixed, design decisions I've made, or things I've recently learned.

The goal isn't to write lengthy articles, but to capture context before I forget it.
