# PRD-BLG-UI-01-01-01 - Formulir Buat Tagihan Berkala

## Identity

| Property | Value |
| :--- | :--- |
| Code | PRD-BLG-UI-01-01-01 |
| Test Type | User Interface Test |
| Module | Penagihan |
| Feature Group | Tagihan Berkala |
| Feature Object | Tagihan Berkala |
| Screen | Buat Tagihan Berkala |
| Priority | P1 (Normal) |

## Description

Pengujian ini memverifikasi validasi seluruh *field* formulir, interaksi *upload file*, serta dialog konfirmasi pengiriman pada halaman Buat Tagihan Berkala.

### In Scope

1. Validasi pengisian *field* wajib, format nomor faktur, batas nominal, dan *upload* lampiran PDF.
2. Interaksi tombol **Kirim**, dialog **Kirim Tagihan**, dan pembatalan formulir.

### Out of Scope

1. Verifikasi perpindahan tugas ke akun Staf Keuangan dan aturan persetujuan (diuji pada Functional Test).

## Screen Elements

### Informasi Tagihan

| No | Elemen | Tipe | Wajib | Keterangan |
| :---: | :--- | :--- | :---: | :--- |
| 1 | Nomor Kontrak | *Dropdown* | Ya | Menampilkan daftar kontrak aktif milik pelanggan |
| 2 | Nomor Faktur | *Text input* | Ya | Maksimal 50 karakter |
| 3 | Nilai Tagihan | Angka | Ya | Nilai positif sesuai sisa termin kontrak |
| 4 | Lampiran Dokumen | *Upload file* | Ya | Format PDF maksimal 10 MB |
| 5 | Kirim | *Button* | - | Memicu validasi dan membuka dialog konfirmasi |

## Test Prerequisite

1. *Environment* *staging* dapat diakses dan berjalan normal.
2. Tersedia akun **Pelanggan A** berstatus aktif yang terhubung ke minimal satu kontrak aktif dengan sisa termin.

## Test Cases

| No | Code | Test Case | Priority |
| :---: | :--- | :--- | :---: |
| 1 | PRD-BLG-UI-01-01-01-01 | [Validasi Formulir Buat Tagihan](UI-01-Task.md) | P1 (Normal) |
