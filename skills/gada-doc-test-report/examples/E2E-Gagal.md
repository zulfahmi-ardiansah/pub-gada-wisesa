# PRD-BLG-E2E-01-01 Siklus Normal Tagihan Berkala hingga Dibayar

## Identity

| Property | Value |
| :--- | :--- |
| Code | PRD-BLG-E2E-01-01 |
| Environment | *Staging* (Aplikasi Contoh v1.2.0) |
| URL | https://staging.contoh.test/penagihan |
| Role | Pelanggan, Staf Keuangan, Approver Keuangan |
| Status | **Gagal** |
| Date | 21 Desember 2026 |

## Description

Pengujian siklus penuh tagihan berkala dari pengajuan hingga pembayaran berstatus **Gagal** karena ditemukan dua cacat lintas tahap, yaitu tagihan yang masih dapat diubah pelanggan saat verifikasi berlangsung ([S2.2.F1](#s22f1-tagihan-masih-dapat-diubah-saat-verifikasi)) serta sisa termin kontrak yang tidak berkurang setelah pembayaran ([S4.2.F1](#s42f1-sisa-termin-tidak-berkurang-setelah-pembayaran)). Perpindahan tugas lintas empat tahap, persetujuan, dan notifikasi berjalan sesuai alur.

Tagihan uji INV-2026-001 dibiarkan dalam status Dibayar pada *staging* agar tim pengembang dapat langsung memeriksa perhitungan sisa termin.

## Test Data

### Accounts

| Role | Name | Username |
| :--- | :--- | :--- |
| Pelanggan A | PT Contoh Sejahtera | pelanggan.a |
| Staf Keuangan A | Staf Contoh | staf.keuangan.a |
| Approver Keuangan A | Approver Contoh | approver.keuangan.a |

### Data

| Parameter | Value |
| :--- | :--- |
| Nomor Kontrak | KTR-2026-001 (sisa termin awal Rp100.000.000) |
| Nomor Faktur | INV-2026-001 |
| Nilai Tagihan | Rp25.000.000 |
| Lampiran Tagihan | 1 *file* PDF |

## Verification

### 1. Pengajuan Tagihan

| Code | Criteria | Status | Notes |
| :---: | :--- | :---: | :--- |
| S1.1 | Tagihan tersimpan dengan nomor faktur, nilai, dan lampiran sesuai isian **Pelanggan A** | Lulus | Seluruh data INV-2026-001 cocok |
| S1.2 | Tagihan berstatus Menunggu Verifikasi dan tampil pada daftar tugas **Staf Keuangan A** | Lulus | Tugas dan notifikasi diterima normal |

### 2. Verifikasi Tagihan

| Code | Criteria | Status | Notes |
| :---: | :--- | :---: | :--- |
| S2.1 | **Staf Keuangan A** dapat membaca seluruh data dan lampiran tagihan | Lulus | Data dan lampiran terbaca utuh |
| S2.2 | **Pelanggan A** tidak dapat mengubah tagihan selama verifikasi berlangsung | **Gagal** | Nilai tagihan masih dapat diubah dan disimpan (lihat [S2.2.F1](#s22f1-tagihan-masih-dapat-diubah-saat-verifikasi)) |
| S2.3 | Setelah verifikasi disimpan, tagihan diteruskan kepada **Approver Keuangan A** | Lulus | Tugas masuk ke daftar persetujuan |

### 3. Persetujuan Tagihan

| Code | Criteria | Status | Notes |
| :---: | :--- | :---: | :--- |
| S3.1 | Tagihan belum berstatus Siap Dibayar sebelum **Approver Keuangan A** menyimpan persetujuan | Lulus | Status tetap Menunggu Persetujuan |
| S3.2 | Setelah disetujui, status berubah menjadi Siap Dibayar dan **Pelanggan A** menerima notifikasi | Lulus | Status dan notifikasi sesuai |

### 4. Pembayaran dan Pemeriksaan Hasil

| Code | Criteria | Status | Notes |
| :---: | :--- | :---: | :--- |
| S4.1 | Pencatatan pembayaran oleh **Staf Keuangan A** mengubah status tagihan menjadi Dibayar | Lulus | Riwayat keputusan tampil lengkap |
| S4.2 | Sisa termin kontrak berkurang sebesar nilai tagihan yang dibayar | **Gagal** | Sisa termin tetap Rp100.000.000 (lihat [S4.2.F1](#s42f1-sisa-termin-tidak-berkurang-setelah-pembayaran)) |

## Findings

Seluruh temuan pada pengujian lintas tahap ini dirangkum pada tabel berikut. Tingkat keparahan merupakan usulan penguji dan perlu dikonfirmasi oleh pemilik produk.

| Code | Category | Severity | Finding |
| :---: | :--- | :---: | :--- |
| [S2.2.F1](#s22f1-tagihan-masih-dapat-diubah-saat-verifikasi) | Cacat Fungsional | **Tinggi** | Tagihan masih dapat diubah **Pelanggan A** saat verifikasi berlangsung |
| [S4.2.F1](#s42f1-sisa-termin-tidak-berkurang-setelah-pembayaran) | Cacat Integrasi Data | **Tinggi** | Sisa termin kontrak tidak berkurang setelah tagihan dibayar |

### S2.2.F1 Tagihan Masih Dapat Diubah saat Verifikasi

Tagihan berstatus Menunggu Verifikasi seharusnya terkunci bagi pelanggan, tetapi tombol **Ubah** tetap aktif dan perubahan nilainya tersimpan. Kondisi ini berisiko membuat nilai yang disetujui berbeda dari nilai yang sudah diperiksa.

#### Expected vs Actual

| Expected Result | Actual Result |
| :--- | :--- |
| Tombol **Ubah** tidak tersedia bagi **Pelanggan A** selama tagihan berstatus Menunggu Verifikasi. | Tombol **Ubah** tetap aktif dan perubahan nilai menjadi Rp26.000.000 berhasil disimpan. |

#### Test Data

| Field | Value |
| :--- | :--- |
| Nilai Tagihan Awal | Rp25.000.000 |
| Nilai Tagihan Perubahan | Rp26.000.000 (dikembalikan ke nilai awal setelah pemeriksaan) |

#### Steps to Reproduce

1. *Login* sebagai **Pelanggan A**, lalu kirim tagihan INV-2026-001 hingga berstatus Menunggu Verifikasi.
2. Buka kembali detail tagihan tersebut dan klik **Ubah**.
3. Ganti **Nilai Tagihan** sesuai **Test Data**, lalu klik **Simpan**.
4. *Login* sebagai **Staf Keuangan A** dan periksa nilai pada detail tagihan yang sama.

#### Evidence

Pada gambar berikut, tombol **Ubah** tetap aktif pada tagihan berstatus Menunggu Verifikasi.

![Tombol Ubah aktif saat verifikasi](images/s22f1-tombol-ubah-aktif-saat-verifikasi.png)

#### Follow Up

Tim *backend* perlu menolak perubahan pada tagihan berstatus Menunggu Verifikasi, sedangkan tim *frontend* perlu menyembunyikan tombol **Ubah** pada status tersebut.

### S4.2.F1 Sisa Termin Tidak Berkurang setelah Pembayaran

Pembayaran INV-2026-001 sudah tercatat, tetapi sisa termin pada kontrak KTR-2026-001 tidak berubah. Akibatnya, pelanggan berpotensi mengajukan tagihan baru yang melampaui nilai termin sebenarnya.

#### Expected vs Actual

| Expected Result | Actual Result |
| :--- | :--- |
| Sisa termin kontrak menjadi Rp75.000.000 setelah tagihan Rp25.000.000 dibayar. | Sisa termin kontrak tetap Rp100.000.000 meskipun tagihan berstatus Dibayar. |

#### Steps to Reproduce

1. Selesaikan verifikasi oleh **Staf Keuangan A** dan persetujuan oleh **Approver Keuangan A** untuk tagihan INV-2026-001.
2. *Login* sebagai **Staf Keuangan A**, lalu catat pembayaran hingga status tagihan menjadi Dibayar.
3. Buka detail kontrak KTR-2026-001 dan periksa nilai **Sisa Termin**.

#### Evidence

Pada gambar berikut, **Sisa Termin** tetap bernilai Rp100.000.000 setelah pembayaran tercatat.

![Sisa termin tidak berubah setelah pembayaran](images/s42f1-sisa-termin-tidak-berkurang.png)

#### Follow Up

Tim *backend* perlu memeriksa proses pembaruan sisa termin saat pembayaran dicatat dan memastikan nilai kontrak ikut diperbarui.
