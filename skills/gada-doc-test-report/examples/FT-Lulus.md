# PRD-PLG-FT-01-02-02-03 Penolakan Pembuatan Pelanggan dengan Kode Duplikat

## Identity

| Property | Value |
| :--- | :--- |
| Code | PRD-PLG-FT-01-02-02-03 |
| Environment | Lokal (Aplikasi Contoh v1.2.0, bukan *staging*) |
| URL | http://localhost:3000/pelanggan/create |
| Role | Administrator |
| Status | **Lulus** |
| Date | 21 Desember 2026 |

## Description

Pengujian penolakan pembuatan pelanggan dengan kode duplikat berstatus **Lulus**. Sistem menolak pendaftaran menggunakan kode pelanggan yang sudah terdaftar, termasuk ketika diuji dengan variasi huruf besar dan kecil, serta tidak menambah baris duplikat pada **Daftar Pelanggan**.

## Verification

| Code | Criteria | Status | Notes |
| :---: | :--- | :---: | :--- |
| C1 | Sistem menolak penyimpanan pelanggan baru karena **Kode Pelanggan** sudah digunakan | Lulus | Penolakan juga berlaku untuk perbedaan huruf besar dan kecil |
| C2 | Sistem menampilkan pesan perbaikan bahwa **Kode Pelanggan** duplikat | Lulus | Pesan peringatan duplikasi tampil dengan jelas |
| C3 | Tidak ada entitas pelanggan duplikat yang tercatat pada **Daftar Pelanggan** | Lulus | Daftar pelanggan tetap konsisten tanpa baris ganda |
