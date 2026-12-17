# Pembuatan Tagihan Berkala

**Pembuatan Tagihan Berkala** digunakan oleh **Pelanggan** untuk mengajukan tagihan baru berdasarkan termin aktif beserta dokumen pendukungnya.

## Alur Kerja

Diagram berikut menggambarkan interaksi antara **Pelanggan** dan **Sistem** mulai dari pembukaan formulir hingga konfirmasi pengiriman tagihan.

![Alur Kerja Pembuatan Tagihan Berkala](2.0-Lampiran/1.0-Alur-Kerja/image.svg)

### 1. Pembukaan Formulir Tagihan

Dari halaman **Daftar Tagihan**, **Pelanggan** menekan tombol **+ Buat Tagihan** untuk membuka formulir pengajuan baru.

### 2. Pengisian Data dan *Upload* Lampiran

**Pelanggan** memilih nomor kontrak dan termin aktif, mengisi nomor faktur, nilai tagihan, serta melakukan *upload* dokumen pendukung.

### 3. Validasi dan Konfirmasi Pengiriman

Saat tombol **Kirim** ditekan, **Sistem** memeriksa kelengkapan *field* wajib dan batas nilai termin sebelum menampilkan dialog konfirmasi **Kirim Tagihan**.

* Apabila data valid dan **Pelanggan** memilih **Ya, Kirim**, tagihan tersimpan berstatus **Menunggu Verifikasi** dan tampil pada daftar tugas **Staf Keuangan**.
* Apabila *field* wajib kosong atau nilai melebihi sisa termin, **Sistem** menahan pengiriman dan menampilkan pesan perbaikan pada *field* terkait.
* Apabila **Pelanggan** memilih **Batal**, pengiriman dibatalkan dan formulir tetap terbuka.

## Tampilan Antarmuka

Proses pembuatan tagihan melalui layar aplikasi terdiri atas dua tahapan antarmuka.

### 1. Pengisian Formulir Tagihan

![Formulir Pembuatan Tagihan](2.0-Lampiran/1.1-Formulir-Tagihan/image.svg)

Lengkapi *field* berikut pada halaman **Buat Tagihan**. Tanda **\*** menandakan *field* wajib diisi.

| No | Kode | Nama Elemen | Wajib | Aturan dan Keterangan |
| :---: | :---: | :--- | :---: | :--- |
| 1 | A1 | Nomor Kontrak **\*** | Ya | Memilih kontrak aktif yang memiliki sisa termin |
| 2 | A2 | Nomor Faktur **\*** | Ya | Mengisi nomor faktur unik maksimal 50 karakter |
| 3 | A3 | Lampiran Dokumen **\*** | Ya | *Upload* *file* PDF maksimal 10 MB |
| 4 | A4 | **Kirim** | - | Memicu validasi dan menampilkan dialog konfirmasi |

### 2. Konfirmasi Pengiriman

![Konfirmasi Pengiriman Tagihan](2.0-Lampiran/1.2-Konfirmasi-Kirim/image.svg)

Pada dialog **Kirim Tagihan**, tekan **Ya, Kirim** (**A5**) untuk mengirim pengajuan atau **Batal** (**A6**) untuk meninjau ulang formulir.
