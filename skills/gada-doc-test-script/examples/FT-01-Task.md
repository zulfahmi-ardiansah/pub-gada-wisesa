# PRD-BLG-FT-01-01-01-01 - Penolakan Pengajuan Melebihi Sisa Termin

## Identity

| Property | Value |
| :--- | :--- |
| Code | PRD-BLG-FT-01-01-01-01 |
| Parent | PRD-BLG-FT-01-01-01 - Pembuatan Tagihan Berkala |
| Priority | P0 (High) |
| Role | Pelanggan |

## Description

**Pelanggan A** mengajukan tagihan dengan nominal melebihi sisa nilai termin kontrak aktif. Sistem harus menolak pengiriman sesuai aturan batas pagu termin (AB-03).

## Test Prerequisite

1. Penguji sudah *login* di *staging* menggunakan akun **Pelanggan A**.
2. Kontrak acuan memiliki sisa nilai termin sebesar Rp25.000.000.
3. Penguji sudah membuka menu **Penagihan > Tagihan Berkala** dan menekan **+ Buat Tagihan**.

## Test Data

| No | Parameter | Nilai |
| :---: | :--- | :--- |
| 1 | Nomor Faktur | INV-2026-OVER-01 |
| 2 | Nilai Tagihan | 30000000 |
| 3 | Lampiran Dokumen | sample_invoice_1MB.pdf |

## Acceptance Criteria

- [ ] Sistem menolak pengajuan dan menampilkan informasi bahwa nilai tagihan melebihi sisa termin kontrak.
- [ ] Data tagihan tidak tersimpan pada Daftar Tagihan dan tidak masuk ke daftar tugas **Staf Keuangan**.

## Test Steps

1. Pilih kontrak acuan pada Nomor Kontrak.
2. Isi Nomor Faktur, Nilai Tagihan, dan *upload* Lampiran Dokumen sesuai Test Data.
3. Klik tombol **Kirim**.
4. Periksa pesan penolakan dari sistem, lalu buka Daftar Tagihan untuk memastikan data tidak tercatat.
