# Profil Dokumen: Panduan Pengguna (*User Manual*)

Gunakan profil ini bersama [SKILL.md](../SKILL.md) saat menyusun atau merevisi panduan pengguna aplikasi maupun perangkat lunak berbasis tangkapan layar (*screenshot*) dan konteks alur kerja. Apabila panduan memerlukan gambar beranotasi kotak sorotan dan *badge* kode (`A1`, `B2`), gunakan skill **`gada-annotate`** secara beriringan.

| Apabila Dokumen Lebih Dominan Berisi | Alihkan ke Profil |
| :--- | :--- |
| Alur kerja lintas peran bisnis, wewenang persetujuan, dan batas waktu (*SLA*) | [sop.md](sop.md) |
| Penjelasan konsep fitur, katalog modul, atau kebijakan produk tanpa panduan klik layar | [wiki.md](wiki.md) |
| Kontrak API, skema basis data, arsitektur layanan, atau keputusan desain sistem | [spesifikasi-teknis.md](spesifikasi-teknis.md) |

---

## 1. Prinsip Rekonstruksi Berbasis Bukti Layar

1. **Inspeksi layar pada resolusi asli.** Catat judul halaman atau dialog, *breadcrumb*, jalur menu, kontrol aktif, tanda wajib isi (`*`), batas karakter yang tampil, serta status antarmuka yang benar-benar terlihat.
2. **Batasi klaim pada bukti yang terlihat.** Sebuah *screenshot* hanya membuktikan keadaan antarmuka saat gambar diambil, bukan keberhasilan transaksi latar belakang yang tidak tampak. Jangan mengarang respons sistem, notifikasi, nilai bawaan *dropdown*, atau batas validasi yang tidak terlihat maupun tidak terkonfirmasi konteks.
3. **Cerminkan semantik aksi yang sebenarnya.** Dokumentasikan aksi sesuai makna asli kontrol pada layar. Sebagai contoh, tombol **Nonaktifkan** didokumentasikan sebagai proses penonaktifan data, bukan penghapusan permanen.
4. **Selesaikan ambiguitas penting sebelum menulis.** Apabila urutan layar, status prasyarat, atau makna kontrol pada gambar belum jelas dan dapat mengubah langkah pengguna, mintalah klarifikasi terlebih dahulu alih-alih menebak.

---

## 2. Penerapan Model Leksikal 3-Lapis pada Antarmuka

Terapkan Model Leksikal 3-Lapis dari [SKILL.md](../SKILL.md#42-model-leksikal-3-lapis-dan-aturan-anti-terjemah-kaku) secara konsisten di seluruh panduan:

1. **Artefak Literal dan Pengenal Sumber (Lapis 1).** Tulis nama tombol, tab, kolom formulir, judul dialog, status antarmuka, dan jalur menu persis karakter demi karakter seperti yang tampil di layar dengan format **huruf tebal** (contoh: **Simpan**, **Create Order**, **Pengaturan > Akses Pengguna**). Format nama berkas, parameter, atau kode status literal dengan *inline code* (contoh: `template-import.xlsx`, `403`).
2. **Area tata letak umum.** Jelaskan bagian antarmuka tanpa label teks eksplisit menggunakan frasa Bahasa Indonesia yang lugas, seperti kotak pencarian, tabel data, panel filter, atau navigasi halaman.
3. **Istilah antarmuka berulang (Lapis 2).** Pertahankan istilah mapan yang muncul di aplikasi (*dashboard*, *dropdown*, *pagination*, *tooltip*). Mengikuti pengecualian Lapis 2 pada [SKILL.md](../SKILL.md#42-model-leksikal-3-lapis-dan-aturan-anti-terjemah-kaku), istilah sistem yang sangat sering berulang pada panduan boleh dicetak tegak secara konsisten di seluruh dokumen atau tetap dicetak miring sesuai glosarium proyek.
4. **Sapaan pembaca.** Gunakan sapaan `pengguna` secara konsisten kecuali suatu tahapan memang ditujukan khusus bagi peran tertentu (misalnya admin, verifikator, atau *approver*).

---

## 3. Struktur Dokumen, Tugas, dan Tahapan

### 3.1 Keselarasan Folder dan Judul Utama

Turunkan judul utama (`#`) langsung dari nama fitur atau folder tanpa awalan berlebih seperti `Daftar-`, `Pengelolaan-`, atau `Panduan-`:

* Apabila folder memakai awalan nomor (misalnya `2.2-Kantor/`), tulis `# 2.2 Kantor`.
* Apabila folder tidak memakai nomor (misalnya `Kantor/` atau `User-Access/`), tulis `# Kantor` atau `# User Access` tanpa mengarang nomor buatan.
* Pertahankan nama resmi fitur dalam bahasa Inggris atau hibrida bila memang demikian penamaannya pada sistem.

Tepat di bawah judul utama, tulis satu paragraf pembuka ringkas yang menjelaskan tujuan fitur dan mencantumkan jalur menu aksesnya secara eksplisit (contoh: `Buka **Pengaturan > Manajemen Pengguna > Akses Pengguna** untuk mengakses halaman ini.`).

### 3.2 Pembagian Tugas (`##`) dan Langkah (`####`)

Kelompokkan setiap tujuan operasional utama ke dalam satu bagian `##` (contoh: `## Melihat Daftar Kantor`, `## Menambah Data Kantor`):

* **Tugas multi-tahap (melibatkan lebih dari satu layar atau dialog).** Tulis tepat satu kalimat penghubung di bawah `##` dengan pola `Untuk <tindakan>, ikuti **<jumlah> langkah** berikut mulai dari <tahap pertama>, <tahap kedua>, hingga <tahap akhir>.` Pecah proses menjadi tahapan layar dengan heading `#### Langkah Ke-1: <Aksi Ringkas>`, `#### Langkah Ke-2: <Aksi Ringkas>`, dan seterusnya, dimulai ulang dari `1` pada setiap bagian `##`. Hindari memecah setiap kolom formulir menjadi langkah terpisah.
* **Tugas satu tahap (selesai dalam satu tampilan).** Hilangkan heading `Langkah Ke-1` dan letakkan tautan gambar beserta uraian langsung di bawah heading `##`.

### 3.3 Penempatan dan Format Keterangan Gambar

Letakkan tautan gambar Markdown tepat di bawah heading tahapan (atau tepat di bawah `##` untuk tugas satu tahap) dengan format `![Gambar <pengenal> - <Judul Singkat>](image/<nama-berkas>.svg)`:

* Apabila panduan bernomor bagian (misalnya `2.2`), format `<pengenal>` sebagai `<bagian>.<urutan>` (contoh: `Gambar 2.2.1 - Formulir Tambah Kantor`).
* Apabila panduan tidak bernomor bagian, format `<pengenal>` sebagai angka berurutan mulai dari `1` di seluruh dokumen (contoh: `Gambar 1 - Daftar Kantor`).
* Tulis judul gambar dalam *Title Case* dengan total teks keterangan (termasuk kata `Gambar` dan nomornya, tanpa menghitung tanda `-`) maksimal lima kata.

---

## 4. Templat dan Contoh Markdown Siap Pakai

### 4.1 Contoh Tugas Multi-Tahap

```markdown
## Menambah Data Kantor

Untuk menambahkan data kantor baru, ikuti **2 langkah** berikut mulai dari pengisian formulir hingga konfirmasi penyimpanan data.

#### Langkah Ke-1: Mengisi Formulir Kantor

![Gambar 2.2.1 - Formulir Tambah Kantor](image/add-1-form.svg)

Pada halaman daftar kantor, klik tombol **Tambah** (`A2`) hingga jendela **Tambah Kantor** terbuka. Lengkapi seluruh kolom wajib pada tabel formulir berikut, lalu klik **Simpan** (`B4`).

#### Langkah Ke-2: Mengonfirmasi Penyimpanan Data

![Gambar 2.2.2 - Dialog Konfirmasi Simpan](image/add-2-confirm.svg)

Periksa kembali kode dan nama kantor pada dialog konfirmasi. Klik **Ya, Simpan** (`B5`) untuk menyimpan data, lalu periksa bahwa baris kantor baru kini tampil pada tabel daftar kantor.
```

### 4.2 Contoh Tabel Ringkasan Tampilan (*Overview Table*)

Gunakan tiga kolom `Kode | Bagian | Keterangan` tanpa kolom `No` karena `Kode` sudah menjadi pengenal unik yang selaras dengan *badge* pada gambar:

```markdown
| Kode | Bagian | Keterangan |
| :---: | :--- | :--- |
| A1 | Kotak pencarian | Mencari data berdasarkan nama atau kode kantor. |
| A2 | **Tambah** | Membuka formulir penambahan data kantor baru. |
| A3 | Tabel data | Menampilkan daftar kantor, status keaktifan, dan tombol aksi. |
```

### 4.3 Contoh Tabel Masukan Formulir (*Form Input Table*)

Gunakan tiga kolom `Kode | Nama | Keterangan` tanpa kolom `No`. Nyatakan satu kali sebelum tabel bahwa tanda `*` menandakan kolom wajib diisi, dengan satu spasi sebelum tanda bintang tebal yang di-*escape* (`Nama Kantor **\***`), sedangkan kolom opsional tanpa tanda:

```markdown
Kolom bertanda **\*** wajib diisi sebelum formulir dapat disimpan.

| Kode | Nama | Keterangan |
| :---: | :--- | :--- |
| B1 | Kode Kantor **\*** | Masukkan kode unik kantor. Maksimal 10 karakter. |
| B2 | Nama Kantor **\*** | Masukkan nama resmi kantor. Maksimal 255 karakter. |
| B3 | Status | Tentukan status keaktifan kantor pada sistem. |
```

---

## 5. Kasus Tepi, Konfirmasi, dan Integrasi Visual

1. **Salah ketik pada label aplikasi.** Apabila teks kontrol di layar mengandung salah ketik ringan, tetap kutip label persisnya saat mengarahkan aksi klik atau isi, lalu gunakan ejaan yang benar pada kalimat penjelasannya.
2. **Tombol ikon tanpa label teks.** Sebutkan wujud visual dan fungsi tombol dalam Bahasa Indonesia (contoh: ikon pensil (**Ubah**) atau ikon tempat sampah (**Hapus**)).
3. **Pemisahan dialog konfirmasi dan aksi permanen.** Jadikan dialog konfirmasi setelah klik simpan, kirim, atau hapus sebagai tahap tersendiri. Ingatkan pengguna data kunci apa yang perlu diperiksa ulang sebelum mengonfirmasi aksi yang tidak dapat dibatalkan.
4. **Verifikasi berbasis keadaan teramati.** Tulis hasil akhir sebagai kondisi layar yang dapat diperiksa langsung oleh pengguna (contoh: *"Periksa bahwa status baris berubah menjadi **Nonaktif** pada tabel daftar"*), bukan klaim atas transaksi basis data di latar belakang.
5. **Integrasi `gada-annotate` dan `gada-diagram`.** Gunakan **`gada-annotate`** untuk seluruh anotasi *bounding box*, *badge* (`A1`, `B2`), pemotongan tepi, dan *overlay* sanitasi data sensitif pada tangkapan layar. Tambahkan diagram melalui **`gada-diagram`** hanya apabila fitur memiliki perpindahan status kompleks yang tidak cukup dijelaskan oleh urutan layar.

---

## 6. Daftar Periksa Profil Panduan Pengguna

- [ ] Seluruh jalur menu, label tombol, nama kolom, dan tanda wajib isi (`*`) cocok persis dengan bukti layar.
- [ ] Setiap kode *badge* (`A1`, `B2`) pada teks dan tabel tersedia pada gambar SVG hasil `gada-annotate` terkait.
- [ ] Tugas multi-tahap memiliki kalimat penghubung berjumlah langkah dan `#### Langkah Ke-N`, sedangkan tugas satu tahap tidak memiliki nomor langkah buatan.
- [ ] Seluruh keterangan gambar memakai *Title Case*, maksimal lima kata, dan tautan SVG valid.
- [ ] Dialog konfirmasi dipisahkan menjadi tahapan tersendiri dan verifikasi akhir merujuk keadaan layar yang teramati.
- [ ] Tidak ada klaim respons sistem, notifikasi, nilai bawaan, atau batas validasi yang dikarang di luar bukti layar dan konteks.
