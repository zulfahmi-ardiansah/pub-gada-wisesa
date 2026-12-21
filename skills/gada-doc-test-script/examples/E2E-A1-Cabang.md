# PRD-BLG-E2E-01-A1 - Pengembalian Revisi oleh Staf Keuangan

## Identity

| Property | Value |
| :--- | :--- |
| Code | PRD-BLG-E2E-01-A1 |
| Parent | PRD-BLG-E2E-01 - Siklus Penagihan Berkala |
| Priority | P1 (Normal) |
| Role | Pelanggan, Staf Keuangan, Approver Keuangan |

## Description

**Staf Keuangan** mengembalikan tagihan berkala kepada **Pelanggan A** karena lampiran belum lengkap. **Pelanggan A** memperbaiki lampiran dan mengirim ulang hingga disetujui oleh **Approver Keuangan**.

## Branch Point

| Property | Value |
| :--- | :--- |
| Base Scenario | PRD-BLG-E2E-01 - Siklus Penagihan Berkala |
| Base Variant | PRD-BLG-E2E-01-01 - Siklus Normal Tagihan Berkala |
| Start Stage | Tahap 2 - Verifikasi Tagihan (Staf Keuangan) |
| Branch Action | Staf Keuangan memilih aksi **Revisi** beserta catatan perbaikan |

### Pre-Branch Checkpoint

- [ ] Tagihan telah diajukan oleh **Pelanggan A** pada Tahap 1 dan berstatus **Menunggu Verifikasi**.
- [ ] Tagihan tampil pada daftar tugas **Staf Keuangan**.

## Test Prerequisite

1. Seluruh akun lintas peran (**Pelanggan A**, **Staf Keuangan A**, **Approver Keuangan A**) aktif di *staging*.
2. Kontrak acuan memiliki sisa termin yang mencukupi.

## Acceptance Criteria

### 1. Pengembalian Revisi

- [ ] Status tagihan berubah menjadi **Perlu Revisi** dan tampil pada daftar tugas **Pelanggan A** beserta catatan dari **Staf Keuangan A**.

### 2. Pengiriman Ulang dan Persetujuan Akhir

- [ ] Setelah **Pelanggan A** mengganti lampiran dan mengirim ulang, status kembali menjadi **Menunggu Verifikasi**.
- [ ] Setelah **Staf Keuangan A** memverifikasi dan **Approver Keuangan A** menyetujui, status akhir berubah menjadi **Siap Dibayar**.

## Test Steps

1. Jalankan Tahap 1 pada Base Flow dengan akun **Pelanggan A** hingga tagihan berstatus **Menunggu Verifikasi**.
2. *Login* sebagai **Staf Keuangan A**, buka detail tagihan, isi catatan "Lampiran berita acara belum ditandatangani", lalu klik **Revisi**.
3. *Login* kembali sebagai **Pelanggan A**, buka tagihan berstatus **Perlu Revisi**, lakukan *upload* "sample_invoice_revisi_1MB.pdf", lalu klik **Kirim Ulang**.
4. Lanjutkan verifikasi oleh **Staf Keuangan A** dan persetujuan akhir oleh **Approver Keuangan A** hingga status menjadi **Siap Dibayar**.
