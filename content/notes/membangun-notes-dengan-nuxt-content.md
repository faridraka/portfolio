---
title: "Membangun Halaman Notes dengan Nuxt Content"
description: "Catatan proses menambahkan devlog dan blog ke portfolio, mulai dari schema koleksi sampai rendering Markdown."
date: 2026-12-10
tag: devlog
draft: false
---

## Kenapa Nuxt Content

Saya ingin menulis devlog dan blog langsung di repository, tanpa database eksternal atau CMS. Nuxt Content membaca file Markdown dan menyimpannya sebagai koleksi yang bisa di-query, jadi alurnya tetap sederhana: tulis file, commit, deploy.

Koleksinya didefinisikan di `content.config.ts`:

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

## Mengambil daftar tulisan

Halaman daftar cukup meminta koleksi `notes` dan mengurutkannya berdasarkan tanggal terbaru. Tulisan draft difilter saat build production, sedangkan saat development tetap terlihat supaya mudah diperiksa.

```ts
const notes = await queryCollection("notes")
  .where("draft", "=", false)
  .order("date", "DESC")
  .all();
```

## Menampilkan isi

Untuk halaman detail, `ContentRenderer` mengubah Markdown menjadi HTML. Blok kode ditangani oleh Shiki, jadi pewarnaan sintaks mengikuti tema terang dan gelap yang sudah dikonfigurasi.

```vue
<template>
  <ContentRenderer v-if="note" :value="note" prose />
</template>
```

## Langkah berikutnya

Yang paling penting bukan fiturnya, tetapi kebiasaan menulis. Saya akan mulai dari catatan kecil: bug yang selesai diperbaiki, keputusan desain, atau hal yang baru dipelajari. Tujuannya bukan menulis panjang, melainkan menangkap konteks sebelum lupa.
