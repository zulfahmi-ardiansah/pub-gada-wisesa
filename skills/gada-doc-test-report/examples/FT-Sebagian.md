# PRD-PLG-FT-01-02-03-02 Pengiriman Ulang Aktivasi Akun Kontak

## Identity

| Property | Value |
| :--- | :--- |
| Code | PRD-PLG-FT-01-02-03-02 |
| Environment | Lokal (Aplikasi Contoh v1.2.0, bukan *staging*) |
| URL | http://localhost:3000/pelanggan/edit |
| Role | Administrator |
| Status | **Sebagian** |
| Date | 21 Desember 2026 |

## Description

Pengujian pengiriman ulang aktivasi akun kontak berstatus **Sebagian**. Aplikasi sudah menampilkan tombol **Kirim Ulang Aktivasi** dan melaporkan pengiriman sukses tanpa dialog konfirmasi, tetapi penerimaan email pada *inbox* kontak belum dapat diperiksa pada lingkungan lokal ([C3.F1](#c3f1-verifikasi-penerimaan-email-pada-inbox-uji-terhambat)).

## Verification

| Code | Criteria | Status | Notes |
| :---: | :--- | :---: | :--- |
| C1 | Tombol **Kirim Ulang Aktivasi** tersedia untuk pelanggan dengan kontak belum aktif | Lulus | Tombol tampil sesuai kondisi akun kontak |
| C2 | Permintaan diproses langsung tanpa *alert* atau dialog konfirmasi | Lulus | Aplikasi melaporkan pengiriman sukses tanpa dialog tambahan |
| C3 | Email aktivasi baru diterima pada alamat **Email Kontak** terdaftar | Belum Diuji | *Inbox* email uji belum tersedia untuk diperiksa (lihat [C3.F1](#c3f1-verifikasi-penerimaan-email-pada-inbox-uji-terhambat)) |

## Findings

Seluruh hambatan pada pengujian ini dirangkum pada tabel berikut. Tingkat keparahan merupakan usulan penguji dan perlu dikonfirmasi oleh pemilik produk.

| Code | Category | Severity | Finding |
| :---: | :--- | :---: | :--- |
| [C3.F1](#c3f1-verifikasi-penerimaan-email-pada-inbox-uji-terhambat) | Hambatan Lingkungan | **Sedang** | Verifikasi penerimaan email aktivasi pada *inbox* uji belum dapat dilakukan |

### C3.F1 Verifikasi Penerimaan Email pada Inbox Uji Terhambat

Sisi antarmuka dan API aplikasi sudah merespons sukses saat tombol **Kirim Ulang Aktivasi** ditekan, tetapi kriteria penerimaan email aktual pada *inbox* kontak belum dapat dibuktikan karena layanan *inbox* uji belum tersedia pada lingkungan lokal.

#### Expected vs Actual

| Expected Result | Actual Result |
| :--- | :--- |
| Aplikasi memproses pengiriman ulang dan email aktivasi terbaru diterima pada *inbox* terdaftar tanpa mengubah data pelanggan lainnya. | Aplikasi melaporkan proses sukses tanpa dialog konfirmasi, tetapi penerimaan email belum dapat diverifikasi karena *inbox* uji belum tersedia. |

#### Test Data

| Field | Value |
| :--- | :--- |
| Account | Administrator (Admin Contoh, admin.contoh) |
| Pelanggan Uji | QA-P-001 (akun kontak belum aktif) |
| Email Kontak | qa.kontak.p001@contoh.test |

#### Steps to Reproduce

1. Buka formulir **Ubah** pada pelanggan uji QA-P-001 yang memiliki akun kontak berstatus belum aktif.
2. Klik tombol **Kirim Ulang Aktivasi** dan amati notifikasi sukses aplikasi tanpa dialog konfirmasi.
3. Periksa *inbox* alamat **Email Kontak** terdaftar untuk memastikan email aktivasi terbaru masuk.

#### Follow Up

Pengujian perlu dilanjutkan pada lingkungan yang terhubung ke *inbox* uji (misalnya *staging* atau *mail catcher* lokal) agar kriteria C3 dapat ditutup.
