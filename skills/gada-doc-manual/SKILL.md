---
name: gada-doc-manual
description: >-
  Workflow khusus penyusunan atau revisi panduan pengguna aplikasi (user manual) berbasis screenshot
  dan anotasi SVG (gada-viz-annotate) dalam Bahasa Indonesia. Aktifkan HANYA ketika pengguna meminta
  membuat atau merevisi user manual/panduan layar aplikasi dari screenshot; jangan gunakan untuk
  artikel wiki, SOP non-aplikasi, proposal, atau tulisan umum.
---

# Gada Doc Manual: *Workflow* Penyusunan Panduan Pengguna Aplikasi

Skill **`gada-doc-manual`** mengatur alur kerja lengkap untuk menyusun atau merevisi panduan pengguna (*user manual*) aplikasi berbasis bukti *screenshot*. Skill ini merupakan *workflow* Lapis 2 yang berdiri di atas dua skill fondasi:

* Gunakan **`gada-wisesa`** untuk seluruh standar bahasa, kalimat pendek mengalir, tata kelola istilah, dan aturan tabel.
* Gunakan **`gada-viz-annotate`** untuk membuat manifes JSON dan merender *screenshot* beranotasi kotak sorotan serta *badge* kode (`A1`, `B2`) ke format SVG.

---

## 1. Alur Kerja dan Gerbang Klarifikasi Awal

Jalankan langkah berikut secara berurutan sebelum menulis isi panduan:

1. **Inspeksi seluruh *screenshot* pada resolusi asli.** Catat judul halaman atau dialog, *breadcrumb*, jalur menu, tombol aktif, tanda wajib isi (`*`), batas karakter yang tampak, serta status antarmuka yang terlihat.
2. **Selesaikan ambiguitas yang memengaruhi langkah pengguna.** Apabila informasi berikut belum jelas dari *screenshot* maupun konteks proyek, tanyakan terlebih dahulu kepada pengguna sebelum menyusun panduan:
   * Jalur menu lengkap menuju fitur dan peran pengguna yang berhak mengaksesnya.
   * Urutan layar yang benar apabila ada lebih dari satu alur atau dialog lanjutan.
   * Semantik asli kontrol yang ambigu (misalnya tombol **Nonaktifkan** berarti penonaktifan data, bukan penghapusan permanen).
   * Konvensi penomoran bagian (apakah folder fitur memakai awalan nomor seperti `2.2-Kantor/` atau tanpa nomor seperti `Kantor/`).
   * **Preferensi penyimpanan aset anotasi**, yakni apakah pengguna ingin menyimpan paket aset sumber lengkap (`material/` dan `annotation/` bersama `image/` agar mudah direvisi ulang) atau hanya menyimpan gambar hasil akhirnya saja (`GUIDE.md` dan `image/*.svg` tanpa menyisakan folder `material/` maupun `annotation/`).
3. **Siapkan dan verifikasi aset anotasi lewat `gada-viz-annotate`.** Susun manifes di `annotation/` (atau di folder sementara bila pengguna memilih gambar akhir saja), render *preview* PNG untuk memeriksa akurasi visual kotak sorotan dan *badge*, render SVG final ke `image/`, lalu bersihkan *file* sementara sesuai mode pilihan pengguna.
4. **Tulis dokumen panduan (`GUIDE.md` atau nama *file* konvensi proyek).** Ikuti struktur pada Bagian 3 hingga Bagian 5.
5. **Jalankan validasi akhir.** Dokumen selesai hanya bila seluruh daftar periksa pada Bagian 6 lulus tanpa temuan.

---

## 2. Prinsip Bukti Layar dan Struktur Folder

### 2.1 Aturan Bukti Layar

* Sebuah *screenshot* hanya membuktikan keadaan antarmuka saat gambar diambil, bukan keberhasilan proses latar belakang yang tidak tampak. Jangan mengarang notifikasi, respons sistem, atau batas validasi di luar bukti layar dan konteks terkonfirmasi.
* Label tombol, tab, *field*, judul dialog, status, dan jalur menu ditulis persis seperti yang tampil di layar dengan **huruf tebal** (contoh: **Simpan**, **+ Tambah**, **Pengaturan > Manajemen Pengguna**).
* Jika label pada aplikasi mengandung salah ketik ringan, tetap rujuk label persisnya saat mengarahkan aksi klik atau *input*, lalu gunakan istilah yang tepat pada penjelasan.
* Tombol ikon tanpa teks dijelaskan melalui wujud dan fungsinya (misalnya ikon pensil (**Ubah**) atau ikon tempat sampah (**Hapus**)).
* Sapa pembaca sebagai `pengguna` secara konsisten kecuali suatu langkah khusus bagi peran tertentu (**Admin**, **Verifikator**, **Approver**).

### 2.2 Struktur Direktori Panduan

Sesuaikan struktur direktori dengan preferensi penyimpanan aset yang dipilih pengguna (atau konvensi repositori yang sudah berjalan):

* **Mode aset lengkap (*reproducible*):** simpan tiga folder aset berdampingan dengan `GUIDE.md` agar sumber asli tetap utuh dan mudah dirender ulang.

  ```text
  <folder-fitur>/
  ├── GUIDE.md
  ├── material/       # PNG screenshot asli tanpa modifikasi
  ├── annotation/     # Manifes JSON untuk gada-viz-annotate
  └── image/          # Hasil render SVG final yang ditautkan di GUIDE.md
  ```

* **Mode gambar akhir saja (*clean output*):** simpan hanya `GUIDE.md` dan `image/` (atau folder gambar konvensi proyek), sementara manifes JSON dan *preview* dikerjakan di folder sementara lalu dihapus setelah SVG final di `image/` terverifikasi.

---

## 3. Struktur Dokumen, Tugas, dan Tahapan

### 3.1 Judul Utama dan Pengantar Fitur

Turunkan judul utama (`#`) langsung dari nama fitur atau folder tanpa awalan berlebih seperti `Daftar-`, `Pengelolaan-`, atau `Panduan-` (misalnya `2.2-Kantor/` menjadi `# 2.2 Kantor`, sedangkan `User-Access/` menjadi `# User Access` tanpa mengarang nomor buatan).

Tepat di bawah judul utama, tulis satu paragraf ringkas berisi fungsi fitur dan jalur menu aksesnya secara eksplisit (contoh: `Buka **Pengaturan > Manajemen Pengguna > Akses Pengguna** untuk mengakses halaman ini.`).

### 3.2 Pembagian Tugas (`##`) dan Tahapan (`####`)

Kelompokkan setiap tujuan operasional utama ke dalam satu bagian `##` (misalnya `## Melihat Daftar Kantor` atau `## Menambah Data Pengguna`):

* **Tugas multi-tahap (melibatkan lebih dari satu layar atau dialog).** Tulis satu kalimat penghubung di bawah `##` dengan pola `Untuk <tindakan>, ikuti **<jumlah> langkah** berikut mulai dari <tahap pertama>, <tahap kedua>, hingga <tahap akhir>.`, lalu pecah dengan `#### Langkah Ke-1: <Aksi Ringkas>`, `#### Langkah Ke-2: <Aksi Ringkas>`, dan seterusnya (mulai ulang dari 1 pada setiap `##`). Jangan memecah tiap *field* formulir menjadi langkah terpisah.
* **Tugas satu tahap (selesai dalam satu layar).** Hilangkan heading `Langkah Ke-1` dan letakkan gambar serta penjelasan langsung di bawah `##`.

---

## 4. Tautan Gambar, Keterangan, dan Tabel Referensi

Letakkan *link* gambar tepat di bawah heading tahapan (atau heading tugas pada tugas satu tahap) dengan format:

`![Gambar <pengenal> - <Judul Singkat>](image/<nama-file>.svg)`

Apabila panduan memiliki nomor bagian (misalnya `3.1`), format `<pengenal>` sebagai `<bagian>.<urutan>` (`Gambar 3.1.2 - Formulir Tambah Pengguna`); apabila tanpa nomor bagian, gunakan angka berurutan mulai dari `1` (`Gambar 2 - Formulir Tambah Pengguna`). Tulis judul dalam *Title Case* dengan panjang seluruh teks keterangan maksimal lima kata (tanda hubung `-` tidak dihitung).

### Contoh Tugas Multi-Tahap dan Tabel Ringkasan (*Overview*)

```markdown
## Menambah Data Kantor

Untuk menambah data kantor baru, ikuti **2 langkah** berikut mulai dari membuka formulir hingga mengisi dan menyimpan data.

#### Langkah Ke-1: Membuka Formulir Tambah Kantor

![Gambar 1 - Halaman Daftar Kantor](image/overview-1-list.svg)

| Kode | Bagian | Keterangan |
| :---: | :--- | :--- |
| A1 | Kotak pencarian | Mencari kantor berdasarkan nama atau kode unit. |
| A2 | **+ Tambah** | Membuka formulir penambahan data kantor baru. |
| A3 | Tabel data | Menampilkan daftar kantor, status keaktifan, dan tombol aksi. |
```

### Contoh Tabel Masukan Formulir (*Form Input*)

Jelaskan satu kali sebelum tabel bahwa tanda `*` menandakan kolom wajib diisi, dengan satu spasi sebelum tanda bintang tebal yang di-*escape* (`Nama Kantor **\***`).

```markdown
Kolom bertanda **\*** wajib diisi sebelum formulir dapat disimpan.

| Kode | Nama | Keterangan |
| :---: | :--- | :--- |
| B1 | Kode Kantor **\*** | Masukkan kode unik kantor. Maksimal 10 karakter. |
| B2 | Nama Kantor **\*** | Masukkan nama resmi kantor. Maksimal 255 karakter. |
| B3 | Status | Tentukan status keaktifan kantor pada sistem. |
```

---

## 5. Konfirmasi, Verifikasi, dan Peringatan

1. **Pisahkan pengiriman formulir dan dialog konfirmasi** menjadi tahap terpisah agar alur mudah diikuti.
2. **Ingatkan pemeriksaan sebelum aksi permanen** (penghapusan, pembatalan, atau pengesahan akhir).
3. **Verifikasi berbasis kondisi layar yang dapat diamati** (contoh: *"Periksa bahwa data baru kini muncul pada tabel daftar"*), bukan klaim transaksi *database* yang tidak terlihat.
4. **Gunakan *callout* secara hemat** (`> [!WARNING]`, `> [!NOTE]`) hanya untuk risiko nyata, aksi yang tidak dapat dibatalkan, atau prasyarat penting.

---

## 6. Contoh Kanonik dan Daftar Periksa Validasi Akhir

Salin pola struktur dari contoh berikut sebelum menulis panduan baru:

* [examples/GUIDE.md](examples/GUIDE.md) untuk struktur panduan lengkap (tugas satu tahap, tugas multi-tahap, tabel *Overview*, tabel *Form Input*, dan konfirmasi).
* [examples/annotation.json](examples/annotation.json) untuk contoh manifes anotasi `gada-viz-annotate` yang selaras dengan `GUIDE.md`.

### Daftar Periksa Validasi Akhir

- [ ] Seluruh jalur menu, label tombol, dan nama *field* cocok persis dengan bukti *screenshot*.
- [ ] Setiap kode *badge* (`A1`, `B2`) pada teks dan tabel tersedia pada gambar SVG terkait hasil `gada-viz-annotate`.
- [ ] Tugas multi-tahap memakai kalimat penghubung dan `#### Langkah Ke-N`, sedangkan tugas satu tahap tidak memakai nomor langkah buatan.
- [ ] Keterangan gambar memenuhi batas maksimal lima kata dan seluruh *link* ke `image/` valid.
- [ ] *File* *screenshot* asli tidak rusak, tata folder sesuai preferensi pengguna (lengkap dengan `material/` dan `annotation/` berisi `.json`, atau bersih hanya menyisakan `image/` tanpa *file* sementara), serta seluruh prosa mematuhi `gada-wisesa` (nol *em-dash*, nol daftar definisi kaku, nol klaim karangan).
