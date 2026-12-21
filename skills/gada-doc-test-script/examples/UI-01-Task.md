# PRD-BLG-UI-01-01-01-01 - Validasi Formulir Buat Tagihan

## Identity

| Property | Value |
| :--- | :--- |
| Code | PRD-BLG-UI-01-01-01-01 |
| Parent | [PRD-BLG-UI-01-01-01 - Formulir Buat Tagihan Berkala](UI-00-Induk.md) |
| Priority | P1 (Normal) |
| Role | Pelanggan |

## Description

Pengujian ini memastikan formulir menerima *input* yang valid beserta *upload* lampiran PDF, dan menahan pengiriman dengan pesan validasi apabila *field* wajib kosong atau format *file* tidak sesuai.

## Test Prerequisite

1. Seluruh prasyarat pada [PRD-BLG-UI-01-01-01](UI-00-Induk.md#test-prerequisite) telah terpenuhi.
2. Penguji sudah *login* menggunakan akun **Pelanggan A**.
3. Penguji sudah membuka menu **Penagihan > Tagihan Berkala** dan menekan tombol **+ Buat Tagihan**.

## Acceptance Criteria

- [ ] Seluruh skenario pada Positive Case dan Negative Case terpenuhi.
- [ ] Tampilan *layout* tidak terpotong atau tumpang tindih saat pesan validasi tampil.

## Positive Case

### 1. Pengisian Formulir Valid dan Konfirmasi Kirim

#### Test Steps

1. Pilih kontrak aktif pertama pada *dropdown* Nomor Kontrak.
2. Isi Nomor Faktur dengan "INV-2026-001" dan Nilai Tagihan dengan "25000000".
3. Lakukan *upload* *file* "sample_invoice_1MB.pdf" pada Lampiran Dokumen.
4. Klik tombol **Kirim**, lalu klik **Batal** pada dialog **Kirim Tagihan** untuk memastikan pembatalan mempertahankan isian.
5. Klik kembali **Kirim**, lalu klik **Ya, Kirim**.

#### Acceptance Criteria

- [ ] Seluruh *field* menerima *input* dan lampiran PDF tanpa pesan *error*.
- [ ] Dialog **Kirim Tagihan** tampil saat tombol **Kirim** ditekan, dan tombol **Batal** menutup dialog tanpa menghapus isian.
- [ ] Setelah **Ya, Kirim** ditekan, pengajuan tersimpan dan halaman kembali ke Daftar Tagihan.

## Negative Case

### 1. Kolom Wajib Kosong atau Hanya Berisi Spasi

#### Test Steps

1. Biarkan Nomor Kontrak belum dipilih, isi Nomor Faktur dengan 5 spasi, dan biarkan Nilai Tagihan serta Lampiran Dokumen kosong.
2. Klik tombol **Kirim**.

#### Acceptance Criteria

- [ ] Sistem menahan pengiriman dan tidak menampilkan dialog **Kirim Tagihan**.
- [ ] Pesan validasi wajib isi muncul pada seluruh *field* wajib terkait.

### 2. Format dan Ukuran Lampiran Tidak Valid

#### Test Steps

1. Isi seluruh *field* wajib lain dengan data valid.
2. Lakukan *upload* *file* "sample_script.exe" pada Lampiran Dokumen, lalu coba ulang dengan *file* "sample_pdf_15MB.pdf".

#### Acceptance Criteria

- [ ] Sistem menolak *file* berformat selain PDF dan menampilkan pesan format tidak didukung.
- [ ] Sistem menolak *file* PDF melebihi 10 MB dan menampilkan pesan batas ukuran.
