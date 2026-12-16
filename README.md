# Editor Motion Graphics

Aplikasi web (PWA) untuk mengubah foto menjadi video animasi langsung dari
browser HP atau komputer — tanpa instalasi berat, tanpa akun, dan tanpa
mengunggah file ke server. Semua proses berjalan lokal di perangkatmu.

Versi aplikasi: **v7 Ringkas**

## Cara pakai (alur utama)

1. **Pilih Foto** — foto yang akan dijadikan video.
2. **Skala** — 720p, 1080p, 1440p, atau 4K.
3. **Format Video** — 9:16 (vertikal), 16:9 (landscape), 1:1 (persegi),
   atau 4:5 (potret).
4. **FPS** — 24, 30, atau 60.
5. **Perintah Animasi** — tulis gerakan yang diinginkan, contoh:
   `awan bergerak perlahan, bintang berkelip, cahaya bulan berdenyut, zoom pelan`
6. Tekan **Putar** untuk pratinjau, lalu **Buat & Unduh Video**.

Contoh perintah lain: `hujan turun, kabut tipis, geser kanan lambat`,
`partikel emas melayang, cahaya berdenyut, loop mulus`,
`glitch neon cepat, zoom masuk dramatis`.

## Fitur Lanjutan

Semua fitur lengkap ada di panel **Fitur Lanjutan** (tertutup secara
default agar layar awal tetap sederhana):

- **Template Editor** — 7 template (promosi produk, logo reveal, quote,
  countdown, lower third, latar neon/partikel, animasi teks), teks/warna/
  font, unggah gambar/logo.
- **Paste Kode HTML** — tempel kode HTML/CSS/JavaScript animasi, pratinjau
  aman di iframe sandbox, render frame-by-frame dengan kontrak
  `window.renderAtTime(seconds, info)`, plus pembuat prompt siap salin.
- **Microstock & Metadata** — 8 template generik tanpa merek, preset
  ekspor 4K landscape dan vertikal, judul/deskripsi/30 kata kunci siap salin.
- **Konverter File Desain** — konversi SVG/PNG/JPG menjadi **EPS, PNG, JPG,
  atau PDF** langsung dari HP. SVG menjadi EPS/PDF vektor asli; cocok untuk
  desainer logo yang tidak punya laptop/PC.
- **Proyek & Ekspor Lain** — simpan/muat proyek lokal, ekspor/impor JSON,
  frame PNG, latar transparan eksperimental.

## Instal sebagai aplikasi (PWA)

Aplikasi ini bisa diinstal ke layar utama dan dibuka offline setelah
kunjungan pertama.

- **Android (Chrome):** buka situsnya, ketuk tombol **Instal Aplikasi** di
  dalam aplikasi, atau menu **⋮ → Instal aplikasi**.
- **iPhone (Safari):** buka situsnya di Safari, ketuk **Bagikan →
  Tambah ke Layar Utama**.
- **Desktop (Chrome/Edge):** klik ikon instal di bilah alamat, atau tombol
  **Instal Aplikasi** di dalam aplikasi.

## Batasan yang jujur

- Format video hasil ekspor adalah **MP4 bila browser mendukung**
  (umumnya Chrome/Android), selain itu **WebM**. Aplikasi selalu
  menampilkan format aktualnya.
- Render **4K / 60 FPS berat untuk HP** dan bisa memakan waktu beberapa
  menit; 1080p 30 FPS adalah pilihan aman.
- Kode animasi tanpa `window.renderAtTime` hanya tampil di pratinjau dan
  tidak bisa diekspor frame-by-frame.
- Konverter: teks SVG yang belum diubah menjadi outline, filter, mask,
  pattern, dan gambar tertanam belum didukung dan akan dilaporkan sebagai
  peringatan. PNG/JPG ke EPS/PDF berisi gambar raster tertanam, bukan
  vektor asli.
- Penerimaan aset di microstock tidak dijamin; periksa aturan label AI
  platform tujuan dan pastikan karyamu orisinal.

## Privasi

Foto, file desain, proyek, dan hasil ekspor **tidak pernah dikirim ke
server**. Semua diproses lokal di browser. Service worker hanya men-cache
berkas aplikasi (HTML, manifest, ikon) agar bisa dibuka offline.

## Pengembangan lokal

Tidak ada proses build. Jalankan server statis apa pun dari folder ini,
misalnya:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`. Service worker dan instalasi PWA
membutuhkan HTTPS atau `localhost`.

Struktur berkas:

```
index.html              aplikasi (satu berkas)
manifest.webmanifest    manifest PWA
sw.js                   service worker (cache app shell)
icons/                  ikon aplikasi 192/512/maskable/apple-touch
.nojekyll               agar GitHub Pages menyajikan berkas apa adanya
```
