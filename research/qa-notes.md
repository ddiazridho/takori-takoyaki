# Catatan QA

## Sumber template
Repo `github.com/themewagon/nova-astro` mengembalikan 404 (per 2026-12-12). Kode diambil dari unduhan resmi ThemeWagon `https://download.themewagon.com/nova-astro-v1.0.0.zip`. Versi terpasang: Astro 7.0.9, Tailwind CSS 4.3.2, React 19.2.5.

## Paritas (Fase 1)
Screenshot demo vs lokal sebelum perubahan (1440×900 dan 390×844, tiap 25% scroll) ada di `research/ref/` (tidak di-commit). Tinggi halaman identik (5613 / 6605 px); selisih piksel 0% kecuali posisi marquee ulasan yang beranimasi (≤1,4%).

## Lighthouse (build produksi, 2026-12-12)
Mobile & desktop: Accessibility 96, Best Practices 100, SEO 100, Agentic Browsing 100. Laporan: `research/lighthouse/`.

Satu audit gagal dan sengaja dibiarkan: `color-contrast` pada warna aksen template `#b98b6e` (eyebrow hero, kata aksen judul) dan abu-abu strip "Varian isi" (asalnya strip logo klien). Ini warna asli template (demo gagal di titik yang sama) dan dipertahankan karena warna harus sama persis dengan template. Bila ingin lolos WCAG AA, gelapkan aksen untuk teks kecil atau naikkan opasitas strip.

Performa (trace, mobile, Slow 4G + CPU 4×): LCP 7,8 dtk vs demo asli 7,3 dtk di kondisi sama. Selisih karena foto hero takoyaki lebih detail (AVIF 105 KB vs 26 KB demo). CLS 0,02 (sama dengan demo).

## Test
`npx vitest run`: 863 lulus, 3 gagal. Ketiganya (`about-expert-contract` ×2, `dev-performance-contract` ×1) sudah gagal di template asli sebelum perubahan apa pun.
