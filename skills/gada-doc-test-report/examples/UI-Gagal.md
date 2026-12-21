# PRD-PLG-UI-01-02-02-01 Validasi Formulir, Simpan, dan Navigasi Tambah Pelanggan

## Identity

| Property | Value |
| :--- | :--- |
| Code | PRD-PLG-UI-01-02-02-01 |
| Environment | Lokal (Aplikasi Contoh v1.2.0, bukan *staging*) |
| URL | http://localhost:3000/pelanggan/create |
| Role | Administrator |
| Status | **Gagal** |
| Date | 21 Desember 2026 |

## Description

Pengujian formulir **Tambah Pelanggan** berstatus **Gagal** karena ditemukan dua cacat antarmuka, yakni kolom wajib yang menerima isian spasi saja ([N1.F1](#n1f1-kolom-wajib-menerima-isian-spasi)) dan ketiadaan penanda merah saat *input* melampaui batas karakter ([N3.F1](#n3f1-penanda-merah-tidak-muncul-saat-melebihi-batas-karakter)). Skenario pengisian nilai valid, pembatalan dialog, validasi format email, dan pencegahan klik ganda berjalan sesuai spesifikasi.

Beberapa catatan pelaksanaan yang perlu diketahui tercatat sebagai berikut.

* Metode eksekusi memakai **otomasi *browser*** pada lingkungan lokal sehingga belum menguji konfigurasi *staging*.
* Pengujian **isian spasi** pada formulir ini dihentikan saat dialog **Simpan Data** muncul tanpa melanjutkan penyimpanan ke basis data.

## Verification

### Positive Case

| Code | Criteria | Status | Notes |
| :---: | :--- | :---: | :--- |
| P1 | Pengisian nilai valid, batas panjang maksimum, dan penyimpanan | Lulus | Data valid tersimpan dan tampil pada **Daftar Pelanggan** |
| P2 | Pembatalan pada dialog konfirmasi dan formulir | Lulus | Menekan **Kembali** mempertahankan isian tanpa menambah data |

### Negative Case

| Code | Criteria | Status | Notes |
| :---: | :--- | :---: | :--- |
| N1 | Kolom wajib dibiarkan kosong atau hanya diisi spasi | **Gagal** | Kolom kosong ditolak, tetapi lima spasi lolos hingga dialog (lihat [N1.F1](#n1f1-kolom-wajib-menerima-isian-spasi)) |
| N2 | Format **Email Kontak** tidak valid | Lulus | Format tidak valid ditolak sebelum dialog **Simpan Data** muncul |
| N3 | *Input* melebihi batas panjang karakter | **Gagal** | Karakter tambahan ditolak, tetapi area *input* tidak berubah merah (lihat [N3.F1](#n3f1-penanda-merah-tidak-muncul-saat-melebihi-batas-karakter)) |
| N4 | Klik ganda cepat pada tombol **Ya, Simpan** | Lulus | Sistem hanya membentuk satu baris pelanggan baru |

## Findings

Seluruh temuan pada pengujian ini dirangkum pada tabel berikut. Tingkat keparahan merupakan usulan penguji dan perlu dikonfirmasi oleh pemilik produk.

| Code | Category | Severity | Finding |
| :---: | :--- | :---: | :--- |
| [N1.F1](#n1f1-kolom-wajib-menerima-isian-spasi) | Cacat Validasi | **Sedang** | Kolom wajib menerima isian yang hanya berupa spasi |
| [N3.F1](#n3f1-penanda-merah-tidak-muncul-saat-melebihi-batas-karakter) | Cacat Antarmuka | **Rendah** | Penanda merah tidak muncul saat *input* melebihi batas karakter |

### N1.F1 Kolom Wajib Menerima Isian Spasi

Validasi kolom wajib pada formulir **Tambah Pelanggan** hanya memeriksa kondisi kosong total tanpa memangkas spasi (*trim*). Akibatnya, *input* yang seluruhnya berupa spasi lolos hingga dialog konfirmasi dan berisiko menyimpan entitas pelanggan yang tampil kosong pada **Daftar Pelanggan**.

#### Expected vs Actual

| Expected Result | Actual Result |
| :--- | :--- |
| Sistem menolak *input* spasi saja, menampilkan pesan wajib diisi, dan tidak memunculkan dialog **Simpan Data**. | Ketiga kolom lolos validasi formulir dan memunculkan dialog **Simpan Data**. |

#### Test Data

Pengujian memakai nilai dasar berikut, lalu mengganti satu per satu kolom target dengan lima karakter spasi secara bergantian.

| Field | Value |
| :--- | :--- |
| Account | Administrator (Admin Contoh, admin.contoh) |
| Kategori Pelanggan | Umum |
| Kode Pelanggan | "     " (5 spasi) atau QA-SPACE-01 |
| Nama Pelanggan | "     " (5 spasi) atau PT Uji Spasi |
| Nama Kontak | "     " (5 spasi) atau Kontak Uji |
| Email Kontak | qa.space@contoh.test |

#### Steps to Reproduce

1. Buka menu **Pelanggan**, lalu tekan tombol **+ Tambah**.
2. Isi seluruh kolom wajib sesuai **Test Data**, lalu ganti nilai **Kode Pelanggan** menjadi lima karakter spasi.
3. Klik tombol **Simpan** dan amati bahwa dialog **Simpan Data** tetap muncul.
4. Ulangi langkah 2 dan 3 untuk kolom **Nama Pelanggan** serta **Nama Kontak**.

#### Follow Up

Tim *frontend* dan *backend* disarankan menerapkan *trim* sebelum memeriksa aturan wajib diisi pada seluruh kolom teks wajib.

### N3.F1 Penanda Merah Tidak Muncul Saat Melebihi Batas Karakter

Pembatasan panjang karakter sudah berhasil mencegah karakter tambahan masuk ke kolom, tetapi indikator warna merah tidak muncul. Pengguna dapat mengira seluruh teks sudah tertampung karena tidak ada tanda visual bahwa batas maksimum telah tercapai (merujuk catatan PRD-PLG-OQ-01).

#### Expected vs Actual

| Expected Result | Actual Result |
| :--- | :--- |
| Karakter tambahan ditolak, nilai sebelumnya tetap terjaga, dan area *input* berubah berwarna merah. | Karakter tambahan ditolak dan nilai tetap terjaga, tetapi warna area *input* tetap hijau tanpa penanda merah. |

#### Test Data

Pengujian dijalankan menggunakan akun Administrator (Admin Contoh, admin.contoh) dengan batas pengisian berikut.

| Field | Batas Uji | Percobaan Tambahan |
| :--- | :--- | :--- |
| Kode Pelanggan | 30 karakter penuh | +1 karakter tambahan |
| Nama Pelanggan | 80 karakter penuh | +1 karakter tambahan |
| Nama Kontak | 80 karakter penuh | +1 karakter tambahan |
| Email Kontak | 120 karakter (format valid) | +1 karakter tambahan |

#### Steps to Reproduce

1. Isi setiap kolom pada formulir **Tambah Pelanggan** tepat hingga batas maksimumnya sesuai **Test Data**.
2. Ketikkan satu karakter tambahan pada masing-masing kolom secara bergantian.
3. Amati warna tepi area *input* pada setiap kolom.

#### Evidence

Pada gambar berikut, kolom **Kode Pelanggan** yang sudah mencapai 30 karakter tetap menampilkan garis tepi hijau saat dicoba diisi karakter tambahan.

![Kode Pelanggan pada batas 30 karakter tetap hijau](images/n3f1-batas-karakter-tanpa-penanda-merah.png)

#### Follow Up

Tim *frontend* perlu menyelaraskan indikator warna tepi kolom dengan keputusan akhir pada PRD-PLG-OQ-01.
