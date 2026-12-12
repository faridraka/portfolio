---
title: "Menulis Teknis yang Enak Dibaca"
description: "Beberapa kebiasaan kecil yang membuat tulisan teknis lebih jelas, ringkas, dan berguna bagi pembaca."
date: 2026-12-05
tag: blog
draft: false
---

## Mulai dari masalah pembaca

Tulisan teknis yang baik biasanya dimulai dari satu pertanyaan konkret: apa yang ingin diketahui pembaca, dan kenapa itu penting? Menjelaskan konteks lebih dulu membuat detail teknis punya tempat berpijak.

Hindari membuka dengan sejarah panjang tentang teknologi yang dipakai. Mulailah dari masalah yang benar-benar dihadapi, lalu tunjukkan jalan keluarnya.

## Satu bagian, satu ide

Paragraf yang menumpuk banyak gagasan sulit diikuti. Pecah penjelasan menjadi bagian kecil dengan satu tujuan jelas. Judul bagian sebaiknya bisa dibaca berurutan dan tetap masuk akal, bahkan tanpa isi paragraf.

> Jika sebuah bagian tidak bisa diringkas dalam satu kalimat, mungkin isinya masih dua bagian.

## Tunjukkan, jangan hanya menjelaskan

Contoh kode yang pendek lebih membantu daripada penjelasan panjang. Beri konteks secukupnya, lalu biarkan kode berbicara:

```ts
function formatDate(value: string, locale = "id-ID") {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}
```

Potongan di atas cukup untuk menunjukkan tiga hal sekaligus: input, opsi format, dan hasil akhir yang deterministik.

## Sunting dengan suara keras

Membaca ulang secara diam sering melewatkan kalimat yang terlalu panjang. Membacanya dengan suara keras memaksa kita berhenti di titik yang membingungkan. Setelah itu, potong kata yang tidak menambah makna.

Menulis teknis bukan soal terdengar pintar. Tujuannya adalah membuat pembaca lebih cepat paham dan lebih percaya diri untuk mencoba sendiri.
