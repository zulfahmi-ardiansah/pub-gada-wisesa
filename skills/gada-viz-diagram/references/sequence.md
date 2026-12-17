# *Sequence Diagram*

Diagram interaksi memakai `sequenceDiagram` Mermaid untuk menggambarkan alur kerja suatu fungsi, yakni siapa melakukan apa pada antarmuka serta bagaimana sistem atau layanan lain merespons. Diagram *sequence* memiliki tata letak tetap sehingga **tidak menggunakan header ELK**. Mulai dari *File* contoh [sequence.txt](../examples/sequence.txt).

---

## 1. Struktur Sumber

```text
sequenceDiagram
    actor Pengguna as Pengguna
    participant Sistem as Sistem

    Pengguna->>Sistem: Buka formulir pengajuan anggaran
    Sistem-->>Pengguna: Tampilkan formulir pengajuan anggaran
    Pengguna->>Sistem: Isi rincian kebutuhan dan jadwal
    Pengguna->>Sistem: Kirim pengajuan anggaran
    Sistem-->>Pengguna: Tampilkan dialog konfirmasi penyimpanan
    alt Pengguna mengonfirmasi penyimpanan
        Pengguna->>Sistem: Konfirmasi penyimpanan data
        Sistem-->>Pengguna: Simpan pengajuan dan teruskan ke daftar tugas Approver
    else Pengguna kembali meninjau formulir
        Pengguna->>Sistem: Batalkan konfirmasi
        Sistem-->>Pengguna: Kembalikan tampilan ke formulir pengajuan
    end
```

Terapkan aturan berikut agar lolos pemeriksaan *lint* dan rapi terbaca:

1. **Partisipan dan aktor.** Deklarasikan setiap peran manusia sebagai `actor` dengan pengenal singkat dan alias nama peran resmi proyek (contoh: `actor Verifikator as Verifikator Dokumen`). Deklarasikan sistem utama sebagai `participant Sistem as Sistem` (bukan `actor`) setelah seluruh aktor manusia. Sistem atau layanan eksternal turut dideklarasikan sebagai `participant` dengan awalan `Sistem` atau `Layanan`.
2. **Jenis panah.** Gunakan `->>` untuk aksi atau permintaan dari aktor/pemanggil dan `-->>` untuk respons dari sistem atau layanan. Jangan gunakan variasi panah lain karena akan ditandai `LINT`.
3. **Gaya teks pesan.** Tulis pesan sebagai klausa perintah ringkas dalam *sentence case*: maksud tindakan pengguna (`Buka ...`, `Isi ...`, `Pilih ...`, `Upload ...`, `Kirim ...`) dan respons sistem (`Tampilkan ...`, `Perbarui ...`, `Simpan ...`, `Kirim notifikasi ...`).
4. **Blok percabangan dan pengulangan.** Gunakan `alt` / `else` untuk cabang alternatif (validasi berhasil atau gagal, konfirmasi atau batal, Setuju / Revisi / Tolak), `opt` untuk langkah opsional (pencarian atau filter), dan `loop` hanya untuk perulangan nyata. Beri label klausa alami seperti `alt Pengguna mengonfirmasi penyimpanan`.

---

## 2. Tingkat Kedalaman (*Granularity*)

1. **Tulis maksud aktivitas, bukan detail antarmuka.** Setiap panah menjelaskan tujuan langkah. Daftar kolom formulir, teks dalam kurung panjang, jalur menu, dan nama tombol literal lebih tepat dijelaskan pada bagian uraian antarmuka atau profil panduan pengguna.
2. **Satu panah untuk satu topik aktivitas.** Formulir dengan beberapa kelompok masukan cukup diwakili satu panah per topik, dan pengisian data selalu dipisahkan dari tindakan akhir seperti `Simpan data`, `Simpan perubahan`, atau `Kirim pengajuan`.
3. **Gambar seluruh percabangan penting.** Validasi atau konfirmasi yang menghasilkan dua jalur berbeda wajib digambarkan dalam blok `alt`.
4. **Satu diagram per fungsi.** Jika sebuah fungsi memiliki variasi kecil (misalnya dua kategori data), tetap gunakan satu diagram dan pakai `alt` hanya pada bagian yang pola interaksinya benar-benar berbeda.

---

## 3. Daftar Periksa Visual

Periksa setiap PNG *preview* untuk memastikan kondisi berikut:

1. Aktor manusia berada di sisi kiri sesuai urutan kemunculan pertama, diikuti `Sistem` dan layanan eksternal di sisi kanan.
2. Setiap teks pesan tampil dalam satu baris tanpa membuat diagram terlalu lebar.
3. Setiap blok `alt`, `opt`, dan `loop` memiliki label jelas dan ditutup dengan `end`.

---

## 4. Keselarasan dengan Halaman Dokumen

Di bawah gambar diagram pada halaman Markdown, uraikan tahapan proses dalam subbab bernomor (`### 1. ...`, `### 2. ...`) yang selaras dengan urutan interaksi serta jelaskan setiap cabang alternatif secara naratif.
