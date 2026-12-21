# Panduan Temuan, *Anchor*, *Retest*, dan Audit Akhir

Panduan ini melengkapi [SKILL.md](../SKILL.md) untuk menangani keputusan detail saat menyusun atau memperbarui laporan hasil pengujian.

---

## 1. Taksonomi Kategori Temuan (`Category`)

Gunakan tujuh kategori baku berikut pada kolom `Category` tabel rekap `## Findings` agar klasifikasi seragam di seluruh laporan.

| Category | Cakupan Temuan |
| :--- | :--- |
| **Cacat Fungsional** | Aturan bisnis dilanggar, alur proses salah, atau penyimpanan dan perubahan data keliru. |
| **Cacat Validasi** | Aturan wajib diisi, *trim* spasi, format *input*, batas panjang, atau pengecekan duplikasi tidak bekerja. |
| **Cacat Antarmuka** | Tata letak rusak, tombol tampil atau tersembunyi keliru, label salah, atau indikator warna tidak sesuai. |
| **Cacat Keamanan / Akses** | Otorisasi peran bocor, dokumen internal terlihat pihak luar, atau indikasi celah XSS dan CSRF. |
| **Cacat Integrasi Data** | Sinkronisasi data antarmodul, katalog, atau respons API gagal memetakan atribut dengan benar. |
| **Hambatan Lingkungan** | Prasyarat di luar cacat aplikasi belum siap (layanan SMTP mati, akun uji belum tersedia, *staging* tidak dapat diakses). |
| **Observasi** | Perilaku janggal yang aturannya belum ditetapkan pada *baseline*, sehingga memerlukan keputusan pemilik produk atau pemeriksaan pengembang. |

---

## 2. Temuan Eksploratif (`EXP`) dan Observasi (`OBS`)

Pengujian nyata kerap mengungkap cacat atau perilaku penting di luar daftar kriteria baku *baseline* (misalnya tag HTML yang dirender sebagai elemen halaman, perubahan status melalui permintaan GET, atau pencarian karakter `%` dan `_`). Tangani kondisi tersebut dengan aturan berikut.

* **Cacat dari uji tambahan (eksploratif)** dicatat pada `## Findings` memakai kode `EXP.F1`, `EXP.F2`, dan seterusnya, dengan kategori sesuai dampaknya (misalnya **Cacat Keamanan / Akses**). Bila temuan eksploratif menunjukkan cacat nyata pada aplikasi, cantumkan secara jelas pada `## Description`.
* **Observasi non-cacat** yang belum memiliki aturan tertulis pada *baseline* dicatat memakai kode `OBS.F1`, `OBS.F2`, dan seterusnya (atau menempel pada kode kriteria terkait bila spesifik pada satu kriteria) dengan kategori **Observasi**. Observasi **tidak mengubah** status *test case* menjadi **Gagal** apabila seluruh kriteria baku sudah **Lulus**.
* **Kejujuran batas pembuktian.** Apabila observasi atau cacat mengindikasikan risiko keamanan yang belum dieksploitasi penuh (misalnya tag `<b>` dirender, tetapi eksekusi skrip belum diuji), nyatakan secara eksplisit bahwa celah baru berupa indikasi dan belum terbukti penuh.

---

## 3. Aturan Pembuatan *Anchor* Internal (`#...`)

Tautan *anchor* di dalam *file* yang sama wajib mengikuti aturan slug GitHub Flavored Markdown (GFM) agar berfungsi di GitHub maupun VS Code:

1. Ubah seluruh huruf judul `###` menjadi huruf kecil.
2. Pertahankan huruf, angka, dan tanda hubung (`-`), lalu hapus tanda titik (`.`) dan tanda baca lain.
3. Ganti setiap spasi menjadi satu tanda hubung (`-`).

| Judul Subbagian (`###`) | Slug *Anchor* yang Benar |
| :--- | :--- |
| `### N1.F1 Kolom Wajib Menerima Isian Spasi` | `#n1f1-kolom-wajib-menerima-isian-spasi` |
| `### C1-C2.F1 Akun Uji Pelanggan Belum Tersedia` | `#c1-c2f1-akun-uji-pelanggan-belum-tersedia` |
| `### S4.2.F1 Sisa Termin Tidak Berkurang setelah Pembayaran` | `#s42f1-sisa-termin-tidak-berkurang-setelah-pembayaran` |
| `### EXP.F1 Tag HTML Dirender pada Daftar Pelanggan` | `#expf1-tag-html-dirender-pada-daftar-pelanggan` |

Pastikan setiap kode temuan yang disebut pada `## Description`, kolom `Notes` pada `## Verification`, dan kolom `Code` pada tabel rekap `## Findings` memakai slug yang identik persis dengan judul `###` tujuannya.

---

## 4. Penamaan Bukti Gambar (*Evidence*) dan Keamanan Data

* Simpan gambar bukti pada folder `images/` di samping *file* laporan dan rujuk sebagai `images/<kode-temuan>-<deskripsi-singkat>.png` (contoh: `images/n3f1-batas-karakter-tanpa-penanda-merah.png`).
* Sertakan satu kalimat pengantar sebelum gambar yang menunjuk langsung bagian mana pada *screenshot* yang membuktikan temuan.
* Pastikan *screenshot* maupun teks laporan bebas dari *password*, *token* autentikasi, dan data sensitif produksi.

---

## 5. Protokol Pembaruan *Retest* (Uji Ulang)

Saat memperbarui laporan pada siklus yang sama setelah pengembang melakukan perbaikan:

1. Perbarui status kriteria yang diuji ulang pada `## Verification` serta perbarui status akhir dan `Date` pada `## Identity`.
2. Ringkas hasil *retest* pada `## Description` (sebutkan versi *build* dan temuan mana yang sudah tertutup maupun masih terbuka).
3. Pada subbagian `#### Follow Up` di tiap temuan yang sudah diuji ulang, tambahkan satu kalimat riwayat verifikasi (misalnya: *"Terverifikasi **Lulus** pada uji ulang 24 Desember 2026 di build v1.2.1."*). Jangan menghapus uraian temuan lama pada siklus yang sama agar jejak audit tetap utuh.
4. Apabila pengujian dilakukan untuk rilis atau siklus baru secara penuh, buat *file* laporan baru pada direktori siklus baru agar *snapshot* rilis lama tetap tidak berubah.

---

## 6. Daftar Periksa Audit Akhir (Wajib Lolos Semua)

Jalankan pemeriksaan berikut sebelum menyerahkan setiap *file* laporan:

- [ ] **Kemandirian dokumen** terjaga dengan penamaan `<CODE>.md`, nol tautan relatif ke dokumen Markdown lain, serta hanya memakai *anchor* `#...` internal dan gambar `images/...`.
- [ ] **Konsistensi status** terpenuhi antara `## Identity` dan seluruh baris `## Verification` mengikuti aturan deterministik (tidak melabeli **Lulus** bila masih ada **Gagal** atau **Belum Diuji**).
- [ ] **Penempatan akun dan data** tepat tanpa satu baris `Username` tunggal di `## Identity`, melainkan tercatat di `## Test Data` (`Role | Name | Username`) untuk skenario multi-akun/E2E atau di `#### Test Data` temuan untuk kasus tunggal.
- [ ] **Ketetapan tabel empat kolom** dipatuhi penuh pada `## Verification` (`Code | Criteria | Status | Notes` dengan kode `P1/N1`, `C1`, atau `S1.1`) serta tabel rekap `## Findings` (`Code | Category | Severity | Finding`) dengan urutan baris yang cocok persis terhadap urutan `###` di bawahnya.
- [ ] **Validitas *anchor* internal** terverifikasi pada seluruh tautan `#...` di `## Description`, `## Verification`, dan tabel rekap `## Findings` dengan titik (`.`) dihapus dan cocok persis dengan judul `###` tujuannya.
- [ ] **Urutan BLUF tiap temuan** konsisten mengikuti alur paragraf konteks dan dampak -> `#### Expected vs Actual` -> `#### Test Data` (opsional) -> `#### Steps to Reproduce` -> `#### Evidence` (opsional) -> `#### Follow Up`.
- [ ] **Kepatuhan `gada-wisesa`** terpenuhi penuh tanpa *em-dash*, tanpa daftar definisi kaku, hemat *backtick*, bebas nama *file* *placeholder* yang tidak relevan, bebas padanan Indonesia kaku (*unggah*, *unduh*, *berkas*, *tangkapan layar*), dan bebas *password* maupun *token*.
