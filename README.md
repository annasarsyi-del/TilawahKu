# TilawahKu — Al-Qur'an, Qari & Cerita Audio (100% Gratis • Tanpa Pro)

Aplikasi web mobile-first (PWA) bergaya *Liquid Glass* untuk mendengarkan murattal **15 Qari Dunia**, **114 Surah Al-Qur'an**, **Cerita Audio Kisah Nabi**, **Suara Alam Latar (Hujan, Ombak, Angin, Malam)**, dan **Mushaf Terjemahan Bahasa Indonesia** — sepenuhnya gratis tanpa tombol/kunci Pro dan tanpa iklan.

## Menjalankan Secara Lokal

```powershell
node server.js
```

Lalu buka **http://localhost:8788** di browser HP atau komputer.

## Deploy Gratis ke Cloudflare Workers / Pages

```powershell
npx wrangler deploy
```

## Fitur Utama (Semua Terbuka Gratis)
- **Beranda**: Lanjut dengar terakhir diputar, statistik tilawah, *Coba Cerita Audio* (Yunus, Luth, Yusuf, Musa dengan sampul buku emas timbul, narasi suara Bahasa Indonesia + tilawah ayat), Qari Favorit, dan surah pilihan harian.
- **Qari**: 15 Qari terkenal dunia (*Mahmoud Khalil Al-Husary, Yasser Al-Dosari, Ahmad Talib bin Humaid, Mishary Rashid Alafasy, Nasser Al-Qatami, Maher Al-Muaiqly, Bandar Baleela, Hazza Al-Balushi, Salah Al-Budair, Ali Al-Hudhaify, Abdurrahman As-Sudais, Saad Al-Ghamdi, Abdul Basit, Al-Minshawi, Saud Al-Shuraim*), fitur **Qari Populer**, **Qari Acak**, dan tanda `BARU`.
- **Pemutar Penuh (Now Playing)**:
  - Pemandangan pegunungan berkabut & pilihan tema latar.
  - Tombol **`🌧️ Hujan`** & mixer suara alam (*Hujan, Hujan Lebat, Ombak, Angin Lembah, Malam Tenang*) berbasis Web Audio API (tanpa jeda *looping*).
  - Tombol **`☰` Lanjut Memutar**: kartu kaca buram daftar 114 surah lengkap dengan pencarian instan, acak (`🔀`), dan ulangi (`🔁`).
  - Tombol **`ق` Mushaf**: teks Arab Utsmani + transliterasi Latin + Terjemahan Kemenag RI.
  - Kecepatan putar (`0.75x`–`2x`), *Sleep Timer*, dan unduh MP3 langsung gratis.
- **Daftar Putar & Pencarian Global**: Koleksi tematik siap putar + buat daftar putar sendiri.
