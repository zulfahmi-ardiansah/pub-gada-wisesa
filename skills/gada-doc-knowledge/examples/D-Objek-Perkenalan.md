# Tagihan Berkala

**Tagihan Berkala** merupakan objek pada grup **Tagihan Berkala** yang mengelola siklus pengajuan, verifikasi, persetujuan, dan pemantauan tagihan berdasarkan jadwal termin.

## Skenario Penggunaan

Diagram berikut memetakan peran yang berinteraksi dengan **Tagihan Berkala** beserta seluruh fungsi pengelolaannya.

![Diagram Use Case Tagihan Berkala](0-Lampiran/1-Skenario-Penggunaan/image.svg)

| Use Case | U.1.1 |
| :--- | :--- |
| **Name** | Pengelolaan Tagihan Berkala |
| **Actors** | Pelanggan, Staf Keuangan, Approver Keuangan, Sistem |
| **Description** | Mengelola siklus tagihan berkala mulai dari pembuatan, pemeriksaan kelengkapan, persetujuan pembayaran, hingga pengiriman notifikasi otomatis |
| **Trigger** | Periode penagihan tiba dan dokumen penyelesaian pekerjaan telah diterbitkan |
| **Preconditions** | <ul><li>Akun pelaku aktif sesuai peran masing-masing</li><li>Data kontrak dan jadwal termin telah terdaftar aktif</li></ul> |
| **Postconditions** | Tagihan tersimpan dan statusnya diperbarui sesuai hasil verifikasi atau persetujuan |
| **Normal Flow** | <ol><li>Pelanggan membuat dan mengirim pengajuan tagihan beserta lampiran.</li><li>Staf Keuangan memeriksa kelengkapan dan nilai tagihan.</li><li>Approver Keuangan menyetujui tagihan untuk diproses ke pembayaran.</li><li>Sistem mengirimkan notifikasi perubahan status kepada pihak terkait.</li></ol> |
| **Alternative Flows** | <ul><li>Staf Keuangan mengembalikan tagihan kepada Pelanggan apabila lampiran perlu diperbaiki.</li></ul> |
| **Exceptions** | Sistem menahan penyimpanan apabila *field* wajib kosong atau nilai tagihan melebihi sisa nilai kontrak |
| **Assumptions** | Jenjang persetujuan keuangan telah dikonfigurasi sebelum penagihan dimulai |
| **Notes and Issues** | Tagihan yang sudah berstatus **Dibayar** tidak dapat diubah kembali |

## Daftar Fungsi

| No | Fungsi | Peran Pelaku | Cakupan Aktivitas |
| :---: | :--- | :--- | :--- |
| 1 | Pembuatan Tagihan Berkala | Pelanggan | Pengisian rincian tagihan, *upload* lampiran, dan pengiriman pengajuan |
| 2 | Verifikasi Tagihan Berkala | Staf Keuangan | Pemeriksaan dokumen dan penerusan ke persetujuan atau pengembalian revisi |
| 3 | Persetujuan Tagihan Berkala | Approver Keuangan | Pemberian persetujuan akhir atau penolakan pengajuan tagihan |
