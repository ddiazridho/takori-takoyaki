# Aset

Daftar semua aset yang dipakai situs Takori Takoyaki: sumber, pemilik/penulis, lisensi, atribusi, dan lokasi file.

## Aset milik Takori Takoyaki

Diambil dari folder `content/` (berkas asli dari pemilik, tidak masuk repo). Turunannya dibuat dengan `node scripts/prepare-takori-assets.mjs` lalu `npm run assets:img` (WebP q80 + AVIF q50, lebar 220–1600 px).

| Aset | Sumber asli | Turunan (lokasi) | Lisensi / hak pakai |
|---|---|---|---|
| Foto Takoyaki Original | `content/Takoyaki Original.png` | `public/assets/images/takori/takoyaki-original{,@220,@480,@640,@1080}.{webp,avif}` | Milik Takori Takoyaki |
| Foto Takoyaki Hitam | `content/Takoyaki Hitam.png` | `public/assets/images/takori/takoyaki-hitam{,@220,@480,@640,@1080}.{webp,avif}`; versi digelapkan untuk latar CTA: `takoyaki-hitam-cta.webp` | Milik Takori Takoyaki |
| Logo Takori Takoyaki | `content/Logo Takori.png` | Logo lengkap: `public/assets/images/takori/takori-logo*.{webp,avif}`; wordmark navbar (latar krem dibuat transparan, tanpa pita tagline): `takori-logo-nav.{webp,png}`; `public/logo.svg` | Milik Takori Takoyaki |
| Favicon | Stempel merah 美味しい dari logo | `public/favicon.svg`, `public/favicon.ico`, `public/favicon-32x32.png`, `public/apple-touch-icon.png` | Milik Takori Takoyaki |
| Gambar Open Graph | Logo lengkap, 1200×630 | `public/og-image.jpg` | Milik Takori Takoyaki |
| Teks dan ulasan | `content/konten web takori.txt`, screenshot ulasan `content/*.jpeg` | `src/data/i18n/nova.json`, `src/data/global/company.json`, `public/llms.txt` | Milik Takori Takoyaki; kutipan ulasan pelanggan ditulis apa adanya |

## Aset bawaan template (tidak ditambah, tetap dipakai)

| Aset | Sumber | Penulis | Lisensi | Lokasi |
|---|---|---|---|---|
| Kode, desain, dan dekorasi SVG template Nova | [ThemeWagon](https://themewagon.com/themes/nova-astro/), unduhan resmi `nova-astro-v1.0.0.zip` | WebScale | Nova Free Release License (`LICENSE.md`); kredit "Distributed by ThemeWagon" dan "Design and development by WebScale" wajib tetap di footer | seluruh repo; `public/assets/decorations/` |
| Font Satoshi, Gambarino | Fontshare | Indian Type Foundry | ITF Free Font License | `public/fonts/satoshi-*.woff2`, `public/fonts/gambarino-400.woff2` |
| Font Outfit | Google Fonts | Rodrigo Fuenzalida | SIL Open Font License 1.1 | `public/fonts/QGYvz*.woff2` |
| Font Anton | Google Fonts | Vernon Adams | SIL Open Font License 1.1 | `public/fonts/1Ptgg*.woff2` |
| Font Barlow Condensed | Google Fonts | Jeremy Tribby | SIL Open Font License 1.1 | `public/fonts/HTx*.woff2` |
| Ikon Phosphor (termasuk `storefront` untuk kartu outlet) | `@phosphor-icons/web` | Phosphor Icons | MIT | `public/fonts/phosphor.woff2`, `src/styles/.generated/` |

Semua font di-self-host dan di-subset oleh template; tidak ada font, ikon, atau gambar yang dimuat dari domain pihak ketiga.

## Aset demo yang dihapus

Foto demo `public/assets/images/t001-nova/`, avatar `i.pravatar.cc`, dan `public/og-image.{png,svg}` milik demo sudah dihapus dan tidak ada di build.
