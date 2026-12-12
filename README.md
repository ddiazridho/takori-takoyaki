# Takori Takoyaki Semarang

Situs satu halaman untuk Takori Takoyaki, dibangun dari template gratis Nova (Astro + Tailwind CSS + React).

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # hasil di dist/
npm run preview
```

## Mengubah konten

- Teks semua section: `src/data/i18n/nova.json`
- Data usaha, outlet, SEO: `src/data/global/company.json`, `src/data/global/seo.json`
- Domain situs: `site.config.mjs` (`SITE_URL`)
- Gambar: taruh berkas asli di `content/`, jalankan `node scripts/prepare-takori-assets.mjs` lalu `npm run assets:img`

Konten yang masih kurang: `research/missing-content.md`. Sumber dan lisensi aset: `ASSETS.md`.

## Template

- Demo: https://themewagon.github.io/nova-astro/
- Unduh: https://themewagon.com/themes/nova-astro/

## Author 
```
Design and code is completely written by WebScale and development team. 
```

## License

 - Design and Code is Copyright &copy; <a href="https://webscale.pl/" target="_blank">WebScale</a>
 - Licensed cover under [MIT]
 - Distributed by <a href="https://themewagon.com" target="_blank">ThemeWagon</a>
