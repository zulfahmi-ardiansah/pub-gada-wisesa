# Tujuan 4: Prosedural dan Panduan Kerja (*How-To, Tutorial, & SOP*)

Gunakan panduan ini bersama [SKILL.md](../SKILL.md) saat dokumen bertujuan menuntun pembaca menjalankan suatu tindakan dari awal hingga selesai secara aman dan akurat. Pertanyaan utama yang dijawab dokumen ini adalah **"Langkah apa yang harus saya jalankan agar tugas ini berhasil?"**.

> [!NOTE]
> ***Workflow* Lapis 2:** Apabila Anda menyusun **panduan pengguna aplikasi berbasis *screenshot***, gunakan skill mandiri **`gada-doc-manual`** (bersama **`gada-viz-annotate`**). Apabila Anda menyusun **spesifikasi *test script* QA (`UI`/`FT`/`E2E`)**, gunakan skill mandiri **`gada-doc-test-script`**.

---

## 1. Pola Berpikir Inti

Mengacu pada kerangka **Diátaxis** dan praktik operasional, pisahkan tiga jenis dokumen prosedural berdasarkan kebutuhan pembacanya:

* **Tutorial (*Learning-oriented*).** Ditujukan bagi pemula agar belajar lewat praktik terbimbing. Langkahnya berurutan ketat, aman dicoba, dan memberi hasil nyata yang menumbuhkan pemahaman dasar.
* **Panduan Cara Kerja / *How-To* (*Goal-oriented*).** Ditujukan bagi pembaca yang sudah mengenal dasar-dasarnya dan ingin segera menyelesaikan satu tugas spesifik (seperti resep masakan). Langsung menuju prasyarat dan urutan aksi tanpa pengantar teori panjang.
* **Prosedur Operasional / SOP (*Multi-role & Compliance*).** Ditujukan bagi tim lintas peran agar proses berulang berjalan seragam, dapat diaudit, jelas penanggung jawabnya, serta mencakup tenggat (*SLA*), serah terima (*handoff*), dan penanganan pengecualian.

---

## 2. Prinsip yang Dijaga dan Hal yang Dihindari

1. **Sebutkan pemicu dan prasyarat sebelum Langkah 1.** Pastikan pembaca tahu izin akses, alat, dokumen, atau kondisi awal apa yang wajib siap sebelum mulai bertindak.
2. **Gunakan kalimat aksi yang tegas dan terukur.**
   * Pada tutorial dan *how-to*, mulai setiap langkah dengan kata kerja perintah langsung (*"Buka..."*, *"Isi..."*, *"Periksa..."*).
   * Pada SOP lintas peran, sebutkan pelaku secara eksplisit dalam kalimat aktif (*"Staf Keuangan memverifikasi kesesuaian faktur maksimal 1 hari kerja"*) dan hindari kalimat pasif tanpa pelaku (*"Faktur diverifikasi"*).
3. **Pisahkan tindakan dan verifikasi hasil.** Jelaskan tanda nyata yang bisa diamati pembaca untuk memastikan langkah atau seluruh prosedur benar-benar berhasil.
4. **Tangani percabangan dan kendala.** Jelaskan apa yang harus dilakukan bila verifikasi gagal, syarat belum terpenuhi, atau proses perlu dibatalkan/dieskalasi.
5. **Jaga fokus pada tindakan.** Jika suatu langkah memerlukan penjelasan konsep latar belakang yang panjang, tautkan ke dokumen pengetahuan (lihat [pengetahuan.md](pengetahuan.md)) alih-alih memutus alur langkah.
6. **Gunakan `gada-viz-diagram` untuk alur bercabang atau lintas peran.** Untuk SOP yang melibatkan dua peran atau lebih, tampilkan diagram BPMN *swimlane* sebelum uraian langkah, dan pastikan nama peran serta kode langkah pada teks cocok persis dengan diagram.

---

## 3. Saran Struktur Awal (Pilih Variasi yang Paling Cocok)

### Variasi A: Tutorial Belajar (Pemula)

1. **Tujuan Belajar dan Hasil Akhir.** Apa yang akan berhasil dibuat atau dikuasai pembaca di akhir sesi.
2. **Persiapan Awal.** Alat, akun, atau bahan contoh yang perlu disiapkan.
3. **Langkah Terbimbing Berurutan.** Tahapan kecil yang saling menyambung dengan tanda keberhasilan di tiap tonggak penting.
4. **Langkah Lanjutan.** Tautan ke topik atau panduan berikutnya.

### Variasi B: Panduan Cara Kerja (*How-To*)

1. **Tujuan Tugas dan Prasyarat.** Kondisi awal agar prosedur dapat dijalankan.
2. **Urutan Langkah.** Daftar bernomor ringkas langsung pada aksi yang diperlukan.
3. **Verifikasi Hasil dan Penanganan Kendala Umum.** Cara memastikan tugas selesai serta solusi cepat bila muncul hambatan.

### Variasi C: Prosedur Operasional Standar (SOP Lintas Peran)

1. **Ruang Lingkup, Pemicu, dan Peran Terlibat.** Kapan prosedur mulai dan selesai, serta tabel peran dan wewenang.
2. **Diagram Alur Proses** *(disarankan via `gada-viz-diagram`)*. Peta besar lintas peran sebelum rincian langkah.
3. **Tahapan Pelaksanaan.** Langkah berurutan (berkode bila memakai diagram) memuat pelaku, tindakan, masukan/keluaran, dan tenggat (*SLA*) bila ada.
4. **Pengecualian, Eskalasi, dan Bukti Kerja.** Perlakuan saat ditolak/revisi/darurat serta bukti bahwa proses selesai.

---

## 4. Contoh Gaya Penyajian (Lintas Domain)

```markdown
## Prosedur Penanganan Pengaduan Layanan Pelanggan

Prosedur ini dimulai saat pengaduan resmi masuk melalui kanal layanan dan berakhir ketika solusi terkonfirmasi oleh pelanggan atau tiket ditutup sesuai ketentuan.

| Kode | Pelaku | Tindakan Operasional | Tenggat |
| :---: | :--- | :--- | :---: |
| `1` | Petugas Layanan | Mencatat ringkasan keluhan, bukti pendukung, dan kategori prioritas pada daftar tiket | 2 jam kerja |
| `2` | Unit Terkait | Memeriksa akar kendala dan menyusun tindak lanjut penyelesaian | 2 hari kerja |
| `3` | Petugas Layanan | Menyampaikan hasil penyelesaian kepada pelanggan dan meminta konfirmasi penutupan | 1 hari kerja |

### Penanganan Pengecualian

* Apabila penyelesaian melewati tenggat 2 hari kerja, Unit Terkait menyampaikan pembaruan status sementara kepada Petugas Layanan untuk diteruskan ke pelanggan dan menaikkan eskalasi ke Koordinator Layanan.
* Apabila pelanggan tidak merespons permintaan konfirmasi dalam 3 hari kerja setelah dua kali pengingat, tiket ditutup otomatis dengan catatan riwayat komunikasi terlampir.
```

---

## 5. Daftar Periksa Singkat

- [ ] Prasyarat dan kondisi awal tertulis sebelum langkah pertama.
- [ ] Setiap langkah menggunakan kalimat perintah langsung (tutorial/*how-to*) atau kalimat aktif berpelaku (SOP), tanpa pasif anonim.
- [ ] Cara memverifikasi keberhasilan langkah dan perlakuan saat terjadi kendala/pengecualian sudah dijelaskan.
- [ ] Nama peran dan kode langkah cocok persis dengan diagram bila memakai `gada-viz-diagram`.
- [ ] Tidak mencampur pembahasan teori panjang di tengah urutan langkah.
