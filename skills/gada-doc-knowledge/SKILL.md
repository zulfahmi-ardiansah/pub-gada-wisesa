---
name: gada-doc-knowledge
description: >-
  Workflow khusus penyusunan atau pemeliharaan dokumentasi pengetahuan produk (product knowledge)
  skala modul dengan arsitektur 6 pilar (Pendahuluan, Analisis Kebutuhan, Proses Bisnis, Detail Fitur,
  Integrasi Sistem, Catatan), taksonomi, dan validasi silang diagram. Aktifkan HANYA ketika pengguna
  meminta set dokumentasi product knowledge 6 pilar; jangan gunakan untuk artikel wiki tunggal,
  penjelasan fitur singkat, kajian, atau dokumentasi umum.
---

# Gada Doc Knowledge: *Workflow* Dokumentasi Pengetahuan Produk

Skill **`gada-doc-knowledge`** membakukan alur kerja penyusunan dokumentasi pengetahuan produk (*product knowledge*) berskala penuh per modul. Skill ini merupakan *workflow* Lapis 2 yang menggabungkan seluruh skill fondasi:

* Gunakan **`gada-wisesa`** untuk seluruh standar bahasa, kalimat mengalir, tata kelola istilah, dan tabel.
* Gunakan **`gada-viz-diagram`** untuk diagram BPMN 2.0 (Level 0 & detail), UML *use case*, *sequence diagram*, arsitektur sistem, dan alur integrasi.
* Gunakan **`gada-viz-annotate`** apabila halaman fungsi pada pilar Detail Fitur menyertakan *screenshot* antarmuka beranotasi SVG.

---

## 1. Alur Kerja dan Gerbang Klarifikasi Awal

Jangan langsung menulis halaman detail sebelum peta besar modul disepakati. Jalankan tahapan berikut secara berurutan:

1. **Kumpulkan sumber kebenaran dan ajukan klarifikasi awal.** Sebelum menyusun taksonomi, pastikan jawaban atas lima hal berikut dari dokumen sumber (FSD, kode sumber, *user guide*) atau pengguna:
   * Daftar modul dan batas tanggung jawab masing-masing modul terhadap modul lain di dalam ekosistem produk.
   * Daftar peran resmi (*role list*) beserta wewenang singkatnya agar konsisten di seluruh teks, *swimlane* BPMN, dan aktor *use case*.
   * Sumber bukti untuk setiap fitur (apakah *screenshot* layar tersedia, atau ada fitur yang belum memiliki tampilan antarmuka sehingga perlu dicatat di pilar Catatan).
   * Integrasi lintas modul maupun sistem/layanan eksternal yang benar-benar dimiliki modul ini.
   * Kebutuhan metadata penerbitan (apakah memakai Markdown polos atau butuh YAML *frontmatter* dan *file* navigasi seperti `metadata.json` sesuai platform penerbitan proyek).
2. **Kunci Taksonomi Modul terlebih dahulu.** Petakan daftar proses bisnis (`P.1`, `P.2`, ...), grup fitur (`D.2`, `D.3`, ...), objek (`D.x.y`), fungsi pada tiap objek (`2.1`, `2.2`, ...), serta proses integrasi (`E.2`, `E.3`, ...). Simpan di pilar `F-Catatan` dan sepakati bersama pengguna sebelum menulis pilar lain.
3. **Susun 6 pilar secara berurutan.** Buka [references/struktur-pilar.md](references/struktur-pilar.md) untuk tata letak folder, urutan penomoran, dan kerangka isi tiap pilar (`A` hingga `F`).
4. **Hasilkan seluruh diagram dan anotasi layar.** Gunakan **`gada-viz-diagram`** (termasuk `--strict-codes` pada BPMN dan `--main "<Nama Modul>"` pada arsitektur integrasi) serta **`gada-viz-annotate`** bila menyertakan *screenshot* antarmuka.
5. **Jalankan audit validasi silang.** Buka [references/validasi-silang.md](references/validasi-silang.md) dan periksa kecocokan 1-ke-1 antara taksonomi, diagram, tabel, dan tautan antarpilar.

---

## 2. Peta 6 Pilar Dokumentasi Produk

Setiap modul disimpan dalam satu folder bernomor (`01-<Nama-Modul>/`) dengan enam pilar berurutan:

| Pilar | Folder | Isi Utama | Aset Visual Utama |
| :---: | :--- | :--- | :--- |
| **A** | `A-Pendahuluan/` | Gambaran umum modul, ruang lingkup grup fitur, daftar peran, dan daftar istilah/glosarium. | Opsional |
| **B** | `B-Analisis-Kebutuhan/` | Pengantar kebutuhan, kebutuhan fungsional per grup fitur, dan kebutuhan nonfungsional. | Opsional |
| **C** | `C-Proses-Bisnis/` | Gambaran proses Level 0 dan uraian langkah per proses bisnis (`P.1`, `P.2`, ...). | BPMN 2.0 via `gada-viz-diagram` (`C.0-Lampiran/`) |
| **D** | `D-Detail-Fitur/` | Grup fitur → Objek (skenario *use case* + daftar fungsi) → Fungsi (alur kerja + tampilan antarmuka). | *Use case* & *sequence* via `gada-viz-diagram`; *screenshot* via `gada-viz-annotate` |
| **E** | `E-Integrasi-Sistem/` | Arsitektur sistem modul, pemanfaatan data lintas modul, dan alur tiap integrasi eksternal. | Arsitektur & alur integrasi via `gada-viz-diagram` (`E.0-Lampiran/`) |
| **F** | `F-Catatan/` | Catatan keterbatasan dokumentasi (misalnya ketiadaan *screenshot*) dan taksonomi utuh proses bisnis serta fitur. | Opsional |

---

## 3. Prinsip Bukti dan Anti-Asumsi

* **Satu sumber kebenaran per fakta.** Nama peran mengikuti daftar peran pada Pilar A; kode proses dan objek mengikuti taksonomi pada Pilar F; label kontrol layar mengikuti *screenshot* nyata atau kode sumber.
* **Catat celah secara terbuka di Pilar F.** Apabila suatu fitur belum memiliki *screenshot*, dokumentasikan secara transparan pada halaman catatan ketiadaan tampilan antarmuka daripada mengarang nama tombol atau urutan *field*.
* **Gaya bahasa mengikuti `gada-wisesa`.** Seluruh narasi memakai Bahasa Indonesia formal yang mengalir, bebas *em-dash*, bebas daftar definisi kaku, dan bebas padanan Indonesia yang janggal.

---

## 4. Rujukan dan Contoh Kanonik

* Baca [references/struktur-pilar.md](references/struktur-pilar.md) sebelum membuat folder dan menyusun isi masing-masing pilar `A` sampai `F`.
* Baca [references/validasi-silang.md](references/validasi-silang.md) sebelum menyerahkan hasil untuk memastikan seluruh pilar, kode diagram, dan *link* saling cocok.
* Lihat contoh kanonik per pilar di `examples/` agar struktur dan format tabel langsung akurat: [A.1-Perkenalan.md](examples/A.1-Perkenalan.md), [C.2-Proses.md](examples/C.2-Proses.md), [D-Objek-Perkenalan.md](examples/D-Objek-Perkenalan.md), [D-Fungsi.md](examples/D-Fungsi.md), dan [E.1-Perkenalan.md](examples/E.1-Perkenalan.md).
