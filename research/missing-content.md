# Konten yang masih kurang

Semua slot di bawah saat ini terisi placeholder `[ISI: ...]` atau memakai solusi sementara. Lokasi isian: `src/data/i18n/nova.json` (kecuali disebut lain).

## Global / SEO
| Slot | Yang dibutuhkan | Format |
|---|---|---|
| Domain situs | Domain asli untuk canonical, sitemap, dan URL OG (`site.config.mjs` → `SITE_URL`, sekarang `https://domain-belum-diisi.example/`) | URL, mis. `https://takoritakoyaki.com/` |
| Nomor WhatsApp | Nomor untuk tombol "Pesan via WhatsApp" (sekarang `https://wa.me/ISI-NOMOR-WHATSAPP`) dan teks footer | Nomor internasional tanpa `+`/spasi, mis. `628123456789` |
| Nomor telepon (opsional) | Untuk tombol telepon melayang dan schema JSON-LD; disembunyikan selama kosong (`src/data/global/company.json` → `phone`) | `+62 ...` |
| Favicon khusus (opsional) | Sekarang memakai stempel merah 美味しい dari logo | SVG atau PNG persegi ≥512×512 |
| Gambar Open Graph khusus (opsional) | Sekarang logo di latar krem | JPG/PNG 1200×630 |
| Media sosial (opsional) | Instagram, TikTok, dll. untuk schema `sameAs` (`company.json` → `socials`) | URL profil |

## Hero
| Slot | Yang dibutuhkan | Format |
|---|---|---|
| Statistik 3 | Angka + label, mis. jumlah porsi terjual atau tahun berdiri | Angka pendek (≤6 karakter) + label ≤4 kata |
| Statistik 4 | Angka + label | Sama seperti di atas |

Statistik 1–2 sudah dari kontenmu: 8 varian isi, 2 outlet.

## Menu
| Slot | Yang dibutuhkan | Format |
|---|---|---|
| Judul section | Sekarang "Menu Takori Takoyaki" (judul sementara); konfirmasi atau ganti | Teks ≤5 kata |
| Harga / isi per porsi (opsional) | Tidak ada slot harga di template; bisa ditambahkan ke judul kartu bila diinginkan | Teks |

## Services (outlet)
| Slot | Yang dibutuhkan | Format |
|---|---|---|
| Deskripsi section | Satu kalimat, mis. jam buka kedua outlet | ≤15 kata |
| Tautan Google Maps resmi (opsional) | Sekarang tautan pencarian Maps dari alamat | URL `maps.app.goo.gl/...` per outlet |

## About Us
| Slot | Yang dibutuhkan | Format |
|---|---|---|
| Foto outlet / tim / proses masak | Sekarang memakai logo | JPG/PNG ≥1280×900, lanskap |
| Foto avatar tim (opsional) | Slot avatar disembunyikan karena tidak ada foto | 3 foto wajah persegi ≥220×220 |

## FAQ
| Slot | Yang dibutuhkan | Format |
|---|---|---|
| Kalimat pengantar | Satu kalimat di bawah judul | ≤20 kata |
| Pertanyaan & jawaban | Minimal 3 pasang (template mendukung berapa pun) | Pertanyaan ≤12 kata, jawaban 1–3 kalimat |

## Review
| Slot | Yang dibutuhkan | Format |
|---|---|---|
| Foto profil pengulas (opsional) | Sekarang memakai inisial | Foto persegi ≥80×80, dengan izin pengulas |
| Nama platform ulasan (opsional) | Screenshot tidak menyebut platform; belum dicantumkan | Teks |

## CTA / footer
| Slot | Yang dibutuhkan | Format |
|---|---|---|
| Nomor WhatsApp | Lihat Global | — |
| Foto latar CTA khusus (opsional) | Sekarang memakai foto Takoyaki Hitam yang digelapkan | JPG lanskap ≥1920×1080 |

## Halaman legal
| Slot | Yang dibutuhkan | Format |
|---|---|---|
| Kebijakan privasi / cookies | Tidak ada konten, jadi halaman dan tautannya dihapus | Teks markdown bila ingin ditambahkan |
