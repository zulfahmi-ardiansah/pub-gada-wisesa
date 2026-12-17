# Penagihan Berkala

Proses ini **(P.1)** menggambarkan rangkaian pengajuan, verifikasi, dan persetujuan tagihan berkala mulai dari penerimaan pengajuan hingga kesiapan pembayaran.

## Diagram Proses

![Diagram Proses Penagihan Berkala](C.0-Lampiran/2-Penagihan-Berkala/image.svg)

## Alur Kerja

### P.1.1 Pembuatan Tagihan Berkala

**Pelanggan** mengisi rincian periode tagihan, nilai tagihan, dan melampirkan dokumen pendukung melalui fungsi Pembuatan Tagihan sebelum mengirim pengajuan ke antrean pemeriksaan.

### P.1.2 Verifikasi Kelengkapan Tagihan

**Staf Keuangan** memeriksa kesesuaian nilai tagihan dan keabsahan dokumen pendukung. Apabila dokumen lengkap dan sesuai, tagihan diteruskan ke **Approver Keuangan**; apabila terdapat kekurangan, tagihan dikembalikan kepada **Pelanggan** untuk diperbaiki.

### P.1.3 Persetujuan Tagihan

**Approver Keuangan** meninjau hasil verifikasi dan memberikan keputusan persetujuan akhir. Tagihan yang disetujui berpindah status menjadi **Siap Dibayar** dan memicu proses pembayaran berikutnya (**P.2**).
