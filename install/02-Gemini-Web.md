# Gemini Web

Pemasangan skill Gada Wisesa pada **Gemini Web** (`gemini.google.com`) dilakukan melalui menu **Skills** dengan meng-*upload* folder skill secara langsung karena Gemini belum mendukung *upload* arsip ZIP. Unduh [Gada-Wisesa.zip](../dist/Gada-Wisesa.zip) terlebih dahulu lalu ekstrak isinya ke komputer hingga terlihat folder `skills/`, atau buka [Langkah Instalasi](00-Langkah-Instalasi.md) untuk aplikasi lain.

Karena setiap skill di-*upload* per folder, pemasangan dilakukan **satu per satu**. Untuk kebutuhan penulisan dokumen umum, cukup pasang folder `gada-wisesa` terlebih dahulu, lalu tambahkan folder skill lain apabila dibutuhkan.

## Memasang Melalui Menu Skills

Untuk memasang skill Gada Wisesa di Gemini Web, ikuti **8 langkah** berikut mulai dari membuka menu **Customize**, memilih folder skill hasil ekstrak, hingga memastikan skill muncul pada daftar **Installed**.

### Langkah Ke-1: Membuka Menu Customize

![Gambar 1 - Menu Customize Gemini](image/gemini-1-menu-customize.svg)

Pada halaman utama Gemini Web, buka menu **Customize** melalui dua kontrol di sisi kiri layar berikut.

| Kode | Bagian | Keterangan |
| :---: | :--- | :--- |
| A1 | **More** | Membuka daftar menu tambahan di bilah sisi kiri |
| A2 | **Customize** | Membuka halaman pengaturan aplikasi dan skill Gemini |

### Langkah Ke-2: Membuka Tab Skills

![Gambar 2 - Tab Skills Gemini](image/gemini-2-tab-skills.svg)

Setelah halaman **Customize Gemini** terbuka, klik tab **Skills** (**A3**) di bagian atas layar untuk membuka daftar skill.

### Langkah Ke-3: Membuka Menu Upload Skill

![Gambar 3 - Menu Tambah Skill](image/gemini-3-pilih-upload.svg)

Pada halaman **Skills**, buka jendela *upload* melalui dua kontrol di sisi kanan atas berikut.

| Kode | Bagian | Keterangan |
| :---: | :--- | :--- |
| A4 | **Create** | Membuka daftar opsi pembuatan atau penambahan skill baru |
| A5 | **Upload** | Membuka jendela untuk meng-*upload* skill dari komputer |

### Langkah Ke-4: Memilih Opsi Upload Folder

![Gambar 4 - Jendela Upload Skill](image/gemini-4-pilih-folder.svg)

Jendela **Upload skill** kini tampil di tengah layar. Klik tautan **folder** (**A6**) untuk memilih folder skill hasil ekstrak (jangan meng-*upload* *file* `.zip` secara langsung).

### Langkah Ke-5: Memilih Folder Skill Hasil Ekstrak

![Gambar 5 - Memilih Folder Skill](image/gemini-5-pilih-skill.svg)

Pada jendela penjelajah *file*, buka folder `skills/` hasil ekstrak `Gada-Wisesa.zip`, lalu pilih salah satu folder skill yang ingin dipasang (disarankan memulai dari `gada-wisesa`).

| Kode | Bagian | Keterangan |
| :---: | :--- | :--- |
| A7 | Folder **`gada-wisesa`** | Memilih satu folder skill yang memuat `SKILL.md` dan seluruh *file* pendukungnya |
| A8 | **Upload** | Mengirim seluruh isi folder skill terpilih ke Gemini Web |

### Langkah Ke-6: Mengonfirmasi Upload di Browser

![Gambar 6 - Konfirmasi Upload Browser](image/gemini-6-konfirmasi-browser.svg)

*Browser* akan menampilkan kotak konfirmasi keamanan sebelum meng-*upload* seluruh *file* di dalam folder skill. Klik tombol **Upload** (**A9**) untuk melanjutkan proses, atau klik **Cancel** untuk membatalkan.

### Langkah Ke-7: Membuat Skill di Gemini

![Gambar 7 - Pratinjau dan Pembuatan Skill](image/gemini-7-simpan-skill.svg)

Gemini akan mengisi kolom **Name**, **Description**, dan **Instructions** secara otomatis dari `SKILL.md`. Setelah memastikan isinya sesuai, klik tombol **Create** (**A10**) di kanan atas untuk menyimpan dan mengaktifkan skill.

### Langkah Ke-8: Memastikan Skill Terpasang

![Gambar 8 - Daftar Skill Terpasang](image/gemini-8-terpasang.svg)

Pemasangan berhasil apabila notifikasi **Skill created** tampil dan `gada-wisesa` muncul pada bagian **Installed** (**A11**). Apabila Anda memerlukan skill lain (`gada-doc-knowledge`, `gada-doc-manual`, `gada-doc-test-report`, `gada-doc-test-script`, `gada-viz-annotate`, atau `gada-viz-diagram`), ulangi **Langkah Ke-3** hingga **Langkah Ke-8** satu per satu untuk setiap folder skill tersebut.
