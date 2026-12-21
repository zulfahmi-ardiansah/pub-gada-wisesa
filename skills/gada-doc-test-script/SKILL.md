---
name: gada-doc-test-script
description: >-
  Workflow khusus penyusunan, pembaruan, atau audit spesifikasi test script QA dalam format Markdown
  (User Interface Test, Functional Test, End-to-End Test) berpola User Story menuju Task, skema kode unik,
  indeks dua tingkat, dan 01-Open-Questions.md. Aktifkan HANYA ketika pengguna meminta membuat atau
  memperbarui dokumen test script QA manual/baseline; jangan gunakan untuk menulis unit test kode
  (Jest, Pytest, Node test) atau laporan bug; untuk laporan hasil eksekusi pengujian gunakan
  gada-doc-test-report.
---

# Gada Doc Test Script: *Workflow* Penyusunan Spesifikasi *Test Script* QA

Skill **`gada-doc-test-script`** membakukan alur kerja penyusunan spesifikasi pengujian (*baseline test script*) berformat Markdown untuk tim QA, Product/Analyst, dan agen AI. Skill ini merupakan *workflow* Lapis 2 yang berdiri di atas **`gada-wisesa`** untuk seluruh standar bahasa, kalimat pendek mengalir (10 hingga 18 kata), anti-*em-dash*, anti-daftar definisi kaku, label UI literal, serta hemat **bold** dan *backtick*.

---

## 1. Gerbang Pertanyaan Awal (Wajib Sebelum Menulis)

Sebelum menulis *test script* untuk modul atau fitur baru, pastikan jawaban tujuh hal berikut dari dokumentasi sumber (misalnya output `gada-doc-knowledge`, FSD, atau kode) atau konfirmasikan kepada pengguna:

1. **Ruang lingkup dan jenis uji.** Modul atau fitur mana yang dikerjakan, dan jenis uji apa saja yang diperlukan (`UI`, `FT`, `E2E`, atau ketiganya)?
2. **Varian produk dan *prefix* kode.** Apakah proyek memiliki lebih dari satu varian produk (misalnya *core* vs *cloud*), dan apa *prefix* serta nomor urut terakhir agar kode tidak pernah tabrakan atau dipakai ulang?
3. **Pemecahan skenario E2E.** Untuk alur End-to-End berskala besar, bagaimana skenario induk dipecah per jalur utama, serta skenario cabang pengecualian apa saja yang perlu dipisahkan?
4. **Peran dan batasan akses.** Peran apa saja yang berhak menjalankan fitur, dan peran apa yang wajib ditolak aksesnya?
5. **Batas validasi eksplisit.** Apakah ada batas panjang karakter, rentang tanggal, ukuran atau format *file*, maupun jumlah baris yang ditetapkan?
6. **Ketergantungan antarelemen layar.** Apakah mencentang atau memilih satu elemen menonaktifkan atau mengubah elemen lain?
7. **Siklus hidup data.** Apabila transaksi sudah diproses atau disetujui, apakah data masih boleh diubah atau dihapus?

Setiap aturan, batas nilai, atau perilaku sistem yang tidak tertulis jelas di sumber **dilarang diasumsikan menjadi kriteria pasti**. Catat seluruh ketidakpastian secara terpusat pada `01-Open-Questions.md` di folder modul terkait.

---

## 2. Prinsip Dasar Spesifikasi Pengujian

1. **Spesifikasi murni, bukan laporan eksekusi.** *Test script* hanya memuat apa yang diuji, langkah, dan kriteria penerimaan. Biarkan seluruh *checklist* `- [ ]` tidak tercentang di Markdown; status *Pass/Fail* dicatat pada alat manajemen uji saat eksekusi, atau pada laporan mandiri per *test case* memakai **`gada-doc-test-report`**.
2. **Berdiri sendiri dan bebas data sensitif.** Salin fakta penting dari dokumen sumber tanpa merujuk *path* folder sumber mentah maupun kode anotasi gambar (`A1`, `B2`). Dilarang mencantumkan URL *staging*/produksi, alamat email asli, atau *password* (cukup tulis nama *environment* dan nama peran akun).
3. **Hindari pengulangan berlebih (*anti-excessive*) tanpa mengurangi *coverage*.**
   * Layar sederhana (halaman Daftar beserta dialog konfirmasinya, atau formulir satu bagian) cukup disusun dalam 1 *Task* UI utuh; pemecahan beberapa *Task* UI hanya untuk layar multi-bagian kompleks.
   * Validasi *field* dasar (kosong, spasi, format, batas panjang), pencarian tabel standar, dan tombol Kembali tanpa efek bisnis cukup diuji di `UI Test`, tidak diulang di `FT`.
   * `FT` berfokus pada aturan bisnis, otorisasi peran, penyimpanan/perubahan/penghapusan data, dan kondisi pengecualian.
   * `E2E` berfokus pada alur lintas tahap dan lintas peran dari awal hingga akhir beserta varian dan cabang pengecualian (batal, revisi, kedaluwarsa, tolak).
4. **Tanpa YAML *frontmatter* dan heading berbahasa Inggris konsisten.** Struktur dijaga penuh oleh hierarki `#` hingga `####` dengan heading standar (`Identity`, `Description`, `Test Prerequisite`, `Acceptance Criteria`, `Test Steps`) agar mudah dipindahkan ke alat manajemen tiket, sementara seluruh isi paragraf dan langkah ditulis dalam Bahasa Indonesia baku.
5. **Penamaan *test case* alami.** *Test case* positif langsung menggambarkan aksi atau hasilnya tanpa embel-embel kata "Valid" (`01-Pembuatan-Delegasi.md`), sedangkan kasus negatif dibedakan dengan awalan seperti `Penolakan` atau `Pembatasan`.

---

## 3. Struktur Folder, Skema Kode, dan Indeks

### 3.1 Struktur Direktori per Modul

```text
<NN>-<Nama-Modul>/
├── 00-Index.md                     # Indeks root modul (E2E -> FT -> UI)
├── 01-Open-Questions.md            # Daftar pertanyaan terbuka terpusat modul
├── A-User-Interface-Test/
│   ├── 00-Index.md
│   └── <GG>-<Nama-Grup>/<OO>-<Nama-Objek>/<NN>-<Nama-Layar>/
│       ├── 00-<Nama-Layar>.md      # Induk layar (User Story)
│       ├── 01-<Nama-Test-Case>.md  # Task UI 1
│       └── 02-<Nama-Test-Case>.md  # Task UI 2
├── B-Functional-Test/
│   ├── 00-Index.md
│   └── <GG>-<Nama-Grup>/<OO>-<Nama-Objek>/<NN>-<Nama-Fungsi>/
│       ├── 00-<Nama-Fungsi>.md     # Induk fungsi (User Story)
│       └── 01-<Nama-Test-Case>.md  # Task FT 1
└── C-End-To-End-Test/
    ├── 00-Index.md
    └── <NN>-<Nama-Skenario>/
        ├── 00-<Nama-Skenario>.md   # Induk skenario (User Story)
        ├── 01-<Nama-Varian>.md     # Task varian 1
        └── A1-<Nama-Cabang>.md     # Task cabang pengecualian 1
```

### 3.2 Skema Kode dan Prioritas

Seluruh segmen nomor memakai 2 digit (`01` hingga `99`). Kode yang pernah digunakan tidak boleh dipakai ulang meskipun *test case* dihapus. Bila proyek memiliki beberapa varian produk, fitur yang sama memakai nomor urutan bersama sehingga hanya berbeda pada `<PREFIX>` varian.

| Entitas | Format Kode | Contoh |
| :--- | :--- | :--- |
| Induk UI / FT (*User Story*) | `<PREFIX>-<MODUL>-<JENIS>-<GG>-<OO>-<NN>` | `PRD-ADM-UI-01-01-01` |
| *Test Case* UI / FT (*Task*) | `<PREFIX>-<MODUL>-<JENIS>-<GG>-<OO>-<NN>-<NN>` | `PRD-ADM-UI-01-01-01-01` |
| Induk E2E (*User Story*) | `<PREFIX>-<MODUL>-E2E-<NN>` | `PRD-ADM-E2E-01` |
| Varian E2E (*Task*) | `<PREFIX>-<MODUL>-E2E-<NN>-<NN>` | `PRD-ADM-E2E-01-01` |
| Cabang E2E (*Task*) | `<PREFIX>-<MODUL>-E2E-<NN>-<A1>` | `PRD-ADM-E2E-01-A1` |
| Aturan Bisnis (FT) | `AB-<NN>` | `AB-01`, `AB-02` |
| *Open Question* | `<PREFIX>-<MODUL>-OQ-<NN>` | `PRD-ADM-OQ-01` |

| Prioritas | Kriteria |
| :--- | :--- |
| `P0 (High)` | Inti bisnis, otorisasi, integritas data, dan perhitungan kritikal. |
| `P1 (Normal)` | Variasi bisnis umum dan penanganan pengecualian. |
| `P2 (Low)` | Risiko rendah atau perilaku opsional. |

### 3.3 Indeks Dua Tingkat dan `01-Open-Questions.md`

| *File* | Peran dan Format |
| :--- | :--- |
| `00-Index.md` (tingkat modul) | H1 `Indeks Pengujian Modul <Nama Modul>`, pengantar ringkas diakhiri total jumlah induk dan *test case*, diikuti tiga H2 berurutan (`End-to-End Test`, `Functional Test`, lalu `User Interface Test`) bertautan ke `00-Index.md` tiap jenis uji. |
| `A/B/C-.../00-Index.md` (tingkat jenis uji) | Daftar inventaris spesifikasi memuat induk dan seluruh *Task* dalam tabel `No \| Code \| Nama` bertautan langsung tanpa kolom status eksekusi. |
| `01-Open-Questions.md` | Daftar pertanyaan terbuka terpusat per fitur dalam tabel `No \| Code \| Dokumen Terkait \| Pertanyaan \| Status \| Keputusan` (`Status` bernilai `Open` atau `Closed`). |

---

## 4. Rujukan dan Contoh Kanonik

* Baca [references/kerangka-ui-ft-e2e.md](references/kerangka-ui-ft-e2e.md) untuk urutan heading pasti, kolom tabel, aturan *anchor link*, dan granularitas subkasus *Positive/Negative* pada `UI`, `FT`, dan `E2E`.
* Baca [references/katalog-uji-field.md](references/katalog-uji-field.md) untuk katalog 8 tipe elemen uji *field* serta daftar periksa validasi akhir sebelum menyerahkan *test script*.
* Lihat contoh kanonik di `examples/` sebelum menulis *file* baru: [00-Index.md](examples/00-Index.md), [01-Open-Questions.md](examples/01-Open-Questions.md), [UI-00-Induk.md](examples/UI-00-Induk.md), [UI-01-Task.md](examples/UI-01-Task.md), [FT-01-Task.md](examples/FT-01-Task.md), dan [E2E-A1-Cabang.md](examples/E2E-A1-Cabang.md).
