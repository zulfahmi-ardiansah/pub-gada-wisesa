# Integrasi Sistem

Modul **Penagihan** memanfaatkan data otentikasi, pesanan, dan katalog dari modul internal lain, serta bertukar data langsung dengan layanan *payment gateway*, sistem akuntansi ERP, dan layanan email SMTP.

## Arsitektur Sistem

Diagram berikut menggambarkan hubungan modul **Penagihan** dengan modul internal lain, *database* terpusat, serta sistem dan layanan eksternal.

![Arsitektur Sistem Modul Penagihan](E.0-Lampiran/1-Perkenalan/image.svg)

Seluruh modul internal berbagi satu *database* utama. Garis putus-putus menandakan pemanfaatan data lintas modul melalui *database* tersebut, sedangkan garis penuh menandakan pertukaran data langsung dengan sistem atau layanan eksternal.

## Daftar Komponen

| No | Komponen | Peran dalam Integrasi |
| :---: | :--- | :--- |
| 1 | Modul Penagihan | Pengelola transaksi tagihan, penerima status pembayaran, dan pengirim jurnal serta notifikasi |
| 2 | Modul Internal Lain | Penyedia data konfigurasi otentikasi, pesanan, dan tarif katalog melalui *database* bersama |
| 3 | *Database* Utama | Penyimpanan terpusat seluruh data transaksi dan konfigurasi modul internal |
| 4 | Layanan *Payment Gateway* | Pemroses pembayaran elektronik dan pengirim status pelunasan ke modul Penagihan |
| 5 | Sistem Akuntansi ERP | Penerima jurnal transaksi pembayaran yang telah disetujui |
| 6 | Layanan Email SMTP | Pengirim notifikasi status tagihan dan pembayaran ke pengguna |

## Daftar Proses

| No | Proses Integrasi | Arah | Pemicu | Mode |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Pemanfaatan Data Lintas Modul | Internal (Masuk dan Keluar) | Pembuatan tagihan dan pencatatan log aktivitas | *Database* bersama |
| 2 | Sinkronisasi Status Pembayaran | Masuk dan Keluar | Pengiriman permintaan bayar dan *webhook* status | REST API JSON |
| 3 | Pengiriman Jurnal Transaksi | Keluar | Perubahan status tagihan menjadi **Dibayar** | Asinkron berbasis antrean |
| 4 | Pengiriman Notifikasi Email | Keluar | Perubahan status tagihan dan pengingat jatuh tempo | Asinkron dan terjadwal |
