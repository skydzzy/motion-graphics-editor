# GerakFoto — Editor Motion Graphics

**Foto diam, jadi video bergerak.**

Ubah foto menjadi video motion graphics langsung dari HP — gratis, tanpa login, dan tanpa mengunggah foto ke server.

GerakFoto — Editor Motion Graphics adalah aplikasi web/PWA dan APK Android untuk membuat video animasi dari foto, template, atau kode HTML. Aplikasi menganalisis warna dan suasana foto secara lokal, lalu menyarankan prompt animasi yang tetap bisa diedit pengguna. Hasilnya dapat diekspor sebagai video atau sebagai file HTML mandiri.

- **Buka aplikasi:** https://skydzzy.github.io/motion-graphics-editor/
- **Unduh APK Android:** https://github.com/skydzzy/motion-graphics-editor/releases
- **Repository:** https://github.com/skydzzy/motion-graphics-editor

> Pilih Release terbaru di halaman unduhan. APK dipasang langsung dari GitHub, bukan dari Google Play. Android mungkin meminta izin memasang aplikasi dari browser/file manager; hanya izinkan bila file berasal dari tautan resmi di atas.

## Cara pakai 1-2-3

1. **Pilih foto** yang ingin dijadikan video.
2. **Pilih skala, format, FPS, dan durasi**, lalu periksa prompt animasi otomatis. Edit prompt atau ketuk salah satu gaya yang disarankan bila ingin hasil berbeda. Tambahkan musik, teks, atau logo bila perlu.
3. **Tekan “Buat & Unduh Video.”** Tunggu render selesai, lalu simpan videonya. Proyek terakhir tersimpan di riwayat lokal agar mudah dibuka kembali.

Tidak perlu membuka **Fitur Lanjutan** untuk alur utama. Panel itu disediakan untuk template, paste kode HTML, microstock, teks/warna/gaya, proyek, konverter file desain, dan pengaturan tambahan.

## Fitur utama

### Foto menjadi video

- Prompt animasi otomatis berdasarkan warna dan suasana foto.
- Tiga pilihan gaya siap ketuk untuk setiap foto.
- Prompt tetap dapat diedit dengan bahasa sendiri.
- Skala 720p, 1080p, 1440p, dan 4K.
- Format 9:16, 16:9, 1:1, dan 4:5.
- Pilihan 24, 30, dan 60 FPS.
- Efek kamera dan atmosfer, antara lain zoom, geser, parallax, orbit, dolly zoom, awan, bintang, hujan, salju, daun, kelopak, asap, kabut, api, percikan, petir, aurora, bokeh, sparkle, kunang-kunang, hujan meteor, gelembung, ripple, neon, glitch, vignette, dan color grading.
- Pratinjau langsung sebelum ekspor.
- Contoh siap coba untuk melihat hasil dan prompt-nya sebelum memakai foto sendiri.
- Pilihan durasi video.
- Musik bawaan dan musik dari perangkat pengguna, dengan pengaturan volume serta fade in/out bila didukung format ekspor.
- Teks dan logo sederhana di alur utama: isi teks, posisi, ukuran, dan warna tanpa harus membuka panel lanjutan.
- Riwayat proyek lokal: foto, prompt, skala, format, FPS, durasi, dan pengaturan terakhir dapat dibuka kembali dari perangkat yang sama.

### Generator kode HTML

- Tombol **Salin Kode HTML** dan **Unduh File HTML**.
- Foto asli tertanam di dalam satu file HTML mandiri.
- Efek mengikuti prompt yang sedang aktif.
- File hasil memiliki pratinjau, play/pause, scrubber, pilihan skala, dan `window.renderAtTime(seconds, info)` untuk render frame-by-frame.
- Tidak bergantung pada library atau CDN eksternal.

### Fitur lanjutan

- Tujuh template motion graphics.
- Paste kode HTML/CSS/JS dengan kontrak `window.renderAtTime`.
- Delapan template generik microstock dan metadata bahasa Inggris siap salin.
- Teks, warna, gaya, simpan/muat proyek, ekspor-impor JSON, dan ekspor frame PNG.
- Konverter file desain SVG/PNG/JPG ke EPS/PNG/JPG/PDF secara lokal.
- PWA yang dapat dipasang dan APK Android.
- Riwayat dan proyek lokal tetap berada di perangkat pengguna; menghapus data browser/aplikasi dapat menghapusnya.

## Privasi

Foto, kode, dan file desain diproses **secara lokal di browser/perangkat pengguna**. Aplikasi tidak meminta login untuk alur utama dan tidak mengunggah foto pengguna ke server pembuat aplikasi.

Catatan:

- Bila pengguna membuka tautan eksternal, mengunduh APK, atau memakai platform lain, kebijakan privasi layanan tersebut berlaku.
- File HTML hasil generator menanam foto yang dipilih. Jangan membagikan file itu bila fotonya bersifat pribadi.
- Proyek yang disimpan aplikasi berada di penyimpanan lokal browser/perangkat dan dapat hilang bila data browser/aplikasi dihapus.

## Batasan yang perlu diketahui

GerakFoto — Editor Motion Graphics membuat **motion graphics 2D dari foto diam**. Gerakan berasal dari kamera, parallax, cahaya, partikel, dan efek di atas foto. Aplikasi ini bukan AI generatif yang dapat menggerakkan tokoh, wajah, tangan, atau objek secara realistis seperti model video AI.

Batasan lain:

- Hasil 4K dari foto beresolusi rendah adalah upscale dan tidak menciptakan detail asli baru.
- Render 4K/60 FPS dapat lambat atau gagal di HP dengan memori terbatas. Gunakan 720p atau 1080p bila perangkat terasa berat.
- Dukungan format video bergantung pada browser/perangkat. Aplikasi memilih MP4 bila didukung, atau WebM sebagai alternatif.
- Prompt bebas hanya menerapkan efek yang dikenali aplikasi. Periksa bagian **Efek aktif** untuk melihat efek yang benar-benar dipakai.
- Konverter EPS/PDF dari PNG/JPG berisi gambar raster tertanam, bukan vektor. SVG menjadi EPS/PDF vektor untuk elemen yang didukung; elemen kompleks dapat menghasilkan peringatan.

## Microstock

Template microstock disediakan sebagai bahan awal generik beserta metadata siap salin. **Penerimaan, penjualan, dan penghasilan di microstock tidak dijamin.**

Pengguna wajib:

- Memakai aset yang benar-benar orisinal dan berhak digunakan.
- Tidak mengunggah foto, karakter, logo, merek, atau karya orang lain tanpa izin.
- Mengikuti aturan label AI dan deklarasi proses dari platform tujuan.
- Memeriksa kualitas, kemiripan, metadata, dan ketentuan lisensi sebelum mengirim aset.

## FAQ

### Apakah aplikasi ini gratis?

Ya. Aplikasi web/PWA dan APK dapat digunakan gratis. Tidak ada pembayaran di dalam aplikasi pada versi publikasi ini.

### Apakah perlu login?

Tidak untuk membuat video dari foto, memakai generator HTML, atau konverter file desain.

### Apakah foto saya diunggah ke server?

Tidak. Pemrosesan foto dilakukan lokal di browser/perangkat. Jangan membagikan file HTML hasil generator bila foto di dalamnya pribadi, karena foto tersebut tertanam di file.

### Kenapa tokoh di foto tidak bergerak seperti video AI?

Karena aplikasi ini membuat motion graphics 2D dari foto diam. Kamera, cahaya, partikel, dan atmosfer bergerak, tetapi tokoh/objek tidak dianimasikan secara realistis.

### Format video apa yang dihasilkan?

MP4 bila browser/perangkat mendukung, atau WebM sebagai alternatif. Ketersediaan dapat berbeda antarperangkat.

### Kenapa render 4K lama?

4K dan FPS tinggi membutuhkan banyak memori dan waktu proses, terutama di HP. Turunkan ke 1080p atau 720p untuk hasil lebih cepat.

### Bisakah saya memakai kode HTML dari AI lain?

Bisa melalui **Fitur Lanjutan → Paste Kode HTML**. Untuk ekspor frame-by-frame, kode perlu menyediakan `window.renderAtTime(seconds, info)`. Kode yang hanya memakai animasi CSS/requestAnimationFrame mungkin hanya tampil di pratinjau.

### Bisakah hasil generator HTML dibagikan?

Bisa, tetapi file tersebut menanam foto asli. Periksa isi dan hak penggunaan foto sebelum membagikannya.

### Apakah hasil microstock pasti diterima?

Tidak. Platform microstock menilai kualitas, orisinalitas, kemiripan, metadata, merek dagang, dan aturan label AI. Aplikasi tidak menjamin penerimaan atau penjualan.

### Bagaimana cara memperbarui aplikasi?

Versi web/PWA mengambil pembaruan dari GitHub Pages setelah aplikasi ditutup dan dibuka lagi. Untuk APK, unduh Release terbaru dari halaman Releases dan pasang sebagai update.

## Lisensi penggunaan

Aplikasi ini **gratis digunakan** untuk membuat video dan file HTML dari bahan milik pengguna sendiri atau bahan yang berhak digunakan pengguna.

Kode aplikasi, nama, ikon, template, dan aset bawaan tetap milik pembuatnya kecuali dinyatakan lain secara tertulis. Ketentuan ini bukan lisensi open source dan tidak memberi izin untuk menjual ulang aplikasi, menghapus atribusi kepemilikan, atau mengklaim kode/aset bawaan sebagai karya sendiri.

Pengguna bertanggung jawab atas foto, musik, teks, logo, merek, dan bahan lain yang dimasukkan ke aplikasi serta atas penggunaan hasil akhirnya.

## Dukungan dan masukan

Laporkan bug dengan menyertakan:

- Jenis HP/browser.
- Skala, format, dan FPS yang dipilih.
- Prompt yang dipakai.
- Langkah sebelum masalah terjadi.
- Screenshot atau rekaman layar bila memungkinkan.

Jangan mengirim kata sandi, OTP, dokumen identitas, atau foto pribadi saat meminta bantuan.
