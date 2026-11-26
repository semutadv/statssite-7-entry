# NusaStat — Portal Statistik Indonesia

Angka resmi Indonesia yang bisa dijelajahi: penduduk, ekonomi, dan kesejahteraan — masing-masing dengan sumber dan tahunnya. Situs statis yang bekerja luring di desktop dan ponsel, tanpa permintaan jaringan.

[![Competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/semutadv/statssite-7-entry/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/semutadv/statssite-7-entry/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

## Isinya

- **Beranda** — ringkasan KPI (penduduk 281,6 juta jiwa 2024, pertumbuhan ekonomi 5,11% 2025, PDB per kapita Rp83,7 juta, kemiskinan 8,07%), grafik penduduk & pertumbuhan, dan rilis terbaru 2026.
- **Penduduk** — seri penduduk 2020–2024, sebaran per pulau (Jawa 54,36%), dan tabel lengkap.
- **Ekonomi** — pertumbuhan PDB 2020–2025, inflasi, dan besarnya ekonomi (PDB Rp23.821 triliun 2025).
- **Sosial** — kemiskinan, pengangguran terbuka, IPM, dan cara membaca angkanya.
- **Sumber & Metode** — setiap angka merujuk ke publikasi resmi BPS atau World Bank WDI.

## Angka

Semua angka diverifikasi dari rilis resmi Badan Pusat Statistik (BPS) dan World Bank WDI pada November 2026; sumbernya dicantumkan di bawah setiap grafik dan tabel. Seri yang bolong di tabel publik (mis. penduduk 2021) dibiarkan bolong — tidak diinterpolasi.

## Menjalankan

```sh
node serve.ts        # buka http://localhost:8080
```

`main.ts` menyalin `app/` dan `screenshots/` ke `/output` (atau `MAKEFUN_OUTPUT_DIR`) dan menulis `dossier.json`.
