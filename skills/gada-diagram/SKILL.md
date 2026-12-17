---
name: gada-diagram
description: >-
  Membuat, memvalidasi (lint), dan merender diagram dokumentasi ke image.svg dari berkas sumber
  annotation.* maupun panduan diagram Mermaid inline. Mendukung diagram proses bisnis BPMN 2.0
  (Level 0 dan swimlane), UML use case (use2case), sequence diagram, arsitektur sistem dan alur integrasi,
  flowchart, serta diagram Mermaid lain (state, class, ER, mindmap, timeline, pie, xychart) dengan palet
  warna seragam dan tata letak ELK. Gunakan saat membuat, memperbaiki, menata ulang, atau merender ulang diagram.
---

# Gada Diagram: Standar Pembuatan dan Rendering Diagram Dokumentasi

Skill **`gada-diagram`** menyediakan standar penulisan sumber diagram, palet warna seragam, pemeriksaan *lint* otomatis, serta pipeline rendering ke `image.svg` dan pratinjau PNG. Seluruh label diagram berbahasa Indonesia mengikuti kaidah bahasa dan terminologi **`gada-wisesa`**.

---

## 1. Mode Penggunaan (Inline Mermaid vs Rendered SVG)

Pilih mode keluaran sesuai kebutuhan dokumen:

1. **Mode publikasi dan diagram kompleks (pipeline `render.js` ke `image.svg`).** Wajib digunakan untuk diagram **BPMN 2.0** dan **UML *use case***, serta disarankan untuk dokumen publikasi/cetak (Word, PDF, Quarto, MDX) atau ketika dibutuhkan palet warna seragam, verifikasi *lint*, dan pratinjau visual PNG.
2. **Mode ringan (blok `mermaid` inline).** Untuk dokumen Markdown-native (GitHub, GitLab, Obsidian, catatan cepat) yang memiliki renderer Mermaid bawaan, Anda dapat menulis blok kode ` ```mermaid ` langsung pada halaman dengan tetap mematuhi aturan struktur, header ELK, dan penamaan pada berkas referensi yang sesuai.

---

## 2. Tata Letak Berkas Sumber (Mode Rendered SVG)

Pada mode rendered SVG, setiap diagram disimpan dalam folder tersendiri berisi satu berkas sumber dan satu hasil render:

```text
<nama-folder-diagram>/
├── annotation.bpmn | annotation.xml | annotation.txt
└── image.svg
```

Berkas `annotation.*` merupakan satu-satunya sumber kebenaran (*single source of truth*). Berkas `image.svg` selalu dihasilkan ulang oleh `scripts/render.js`, lalu ditautkan di Markdown sebagai tautan gambar (contoh: `![Diagram Proses Persetujuan](lampiran/1-persetujuan/image.svg)`). Apabila repositori kerja sudah memiliki konvensi folder lampiran tersendiri, ikuti struktur folder repositori tersebut sambil mempertahankan pasangan `annotation.*` dan `image.svg`.

| Jenis Diagram | Berkas Sumber | Referensi | Berkas Contoh |
| :--- | :--- | :--- | :--- |
| Proses bisnis BPMN 2.0 (Level 0 dan detail *swimlane*) | `annotation.bpmn` | [references/bpmn.md](references/bpmn.md) | [bpmn-level-0.bpmn](examples/bpmn-level-0.bpmn), [bpmn-process.bpmn](examples/bpmn-process.bpmn) |
| UML *use case* | `annotation.xml` | [references/usecase.md](references/usecase.md) | [usecase.xml](examples/usecase.xml) |
| *Sequence diagram* (alur kerja interaksi) | `annotation.txt` | [references/sequence.md](references/sequence.md) | [sequence.txt](examples/sequence.txt) |
| Arsitektur sistem dan alur integrasi | `annotation.txt` | [references/integration.md](references/integration.md) | [integration-architecture.txt](examples/integration-architecture.txt), [integration-flow.txt](examples/integration-flow.txt) |
| *Flowchart* (logika keputusan dan alur proses) | `annotation.txt` | [references/flowchart.md](references/flowchart.md) | [flowchart.txt](examples/flowchart.txt) |
| Diagram Mermaid lain (*state*, *class*, ER, *mindmap*, *timeline*, *pie*, *xychart*) | `annotation.txt` | [references/other-diagrams.md](references/other-diagrams.md) | [state.txt](examples/state.txt) |

Salin berkas contoh yang sesuai lalu sunting isinya, alih-alih menulis struktur berkas dari nol.

Setiap diagram Mermaid bertipe graf (`flowchart`, `graph`, `stateDiagram-v2`, `classDiagram`, `erDiagram`) menggunakan tata letak ELK melalui blok header di awal berkas, sedangkan `sequenceDiagram` dan diagram tata letak tetap (*mindmap*, *timeline*, *pie*, *quadrantChart*) tidak memakai header ini:

```text
---
config:
  layout: elk
---
```

---

## 3. Persiapan Dependensi (Sekali per Perangkat)

Pustaka rendering dipasang secara global satu kali per mesin sehingga folder skill ini dapat disalin ke proyek mana pun tanpa `npm install` ulang:

```bash
npm install -g --allow-scripts=puppeteer @mermaid-js/mermaid-cli@12.2.0 bpmn-to-image@0.10.0 puppeteer@25.19.0 github:zulfahmi-ardiansah/pub-use-to-case
```

Bendera `--allow-scripts=puppeteer` mengizinkan Puppeteer mengunduh peramban Chromium bawaannya, sedangkan `use2case` dipasang dari GitHub. Skrip `scripts/render.js` secara otomatis mencari pustaka di `node_modules` lokal terdekat atau di `npm root -g`. Jalankan `node scripts/render.js --help` untuk melihat seluruh opsi CLI.

---

## 4. Alur Kerja Pembuatan Diagram

1. **Kumpulkan fakta dari sumber.** Setiap proses, langkah, peran, fungsi, sistem, status, dan objek data pada diagram harus berasal dari dokumen sumber, kode, spesifikasi, atau halaman Markdown terkait. Apabila ada node yang belum memiliki sumber, tanyakan kepada pengguna terlebih dahulu. Tahap ini selesai ketika setiap node terencana terhubung ke sumber nyata.
2. **Baca seluruh referensi tipe diagram.** Buka dan pahami berkas pada `references/` yang sesuai sebelum menulis sumber diagram.
3. **Tulis berkas sumber.** Mulai dari contoh pada `examples/`. Gunakan label Bahasa Indonesia sesuai standar **`gada-wisesa`** dan glosarium proyek yang berlaku.
4. **Buat pratinjau PNG dan periksa visual.** Render PNG ke folder sementara agar `image.svg` belum berubah:

   ```bash
   node <skill-dir>/scripts/render.js --png <folder-sementara> [--main "<Nama Modul>"] [--strict-codes] <berkas-atau-folder>...
   ```

   Argumen berupa folder akan memindai seluruh berkas `annotation.*` di dalamnya. Buka setiap PNG yang dihasilkan, lalu periksa terhadap daftar periksa visual pada referensi terkait. Perbaiki sumber dan ulangi hingga hasil akhir menampilkan `0 lint issue(s)`, tanpa baris `FAIL`, dan seluruh PNG lolos pemeriksaan visual.
5. **Render SVG final.** Jalankan perintah yang sama tanpa `--png`. Setiap `image.svg` akan ditulis berdampingan dengan berkas sumbernya.
6. **Cocokkan ulang dengan halaman dokumen.** Pastikan setiap kode atau nomor langkah pada diagram (misalnya `P.2.1`, `I.3`, atau langkah bernomor) memiliki judul bagian yang sama persis pada halaman Markdown, dan seluruh tautan gambar dapat dibuka.

Pekerjaan dinyatakan selesai apabila seluruh PNG pratinjau telah diperiksa, eksekusi final berakhir dengan kode keluar `0` (`0 lint issue(s)` dan tanpa `FAIL`), `image.svg` telah terbentuk, dan seluruh kode diagram selaras dengan dokumen.

---

## 5. Perilaku Renderer dan Pemeriksaan *Lint*

* **Pewarnaan otomatis.** Untuk seluruh diagram Mermaid dan *use case*, warna diterapkan otomatis oleh `render.js` berdasarkan bentuk, label, dan posisi node. Berkas sumber Mermaid tidak boleh memuat `classDef`, `class` (di luar `classDiagram`), maupun `style`. Khusus BPMN, atribut warna ditulis langsung pada setiap bentuk sesuai [references/bpmn.md](references/bpmn.md).
* **Cakupan pemeriksaan `LINT`.** Pemeriksaan otomatis memvalidasi jenis elemen BPMN, penamaan *pool*, warna dan ukuran elemen, *link event* tanpa panah keluar, batas sistem dan sisi aktor pada *use case*, header ELK, jenis panah dan partisipan `Sistem` pada *sequence*, larangan gaya manual pada Mermaid, larangan kata `Data` pada label panah arsitektur, serta pencocokan modul utama arsitektur. Kualitas tata letak (teks bertumpuk, panah bersilangan, label terpotong) hanya terlihat dari pratinjau PNG.
* **Opsi `--main "<Nama Modul>"`.** Menentukan modul utama pada diagram arsitektur (`subgraph Platform`) agar diwarnai biru, sedangkan modul internal lain diwarnai abu-abu. Tanpa opsi ini, renderer mencoba membaca properti `name` dari berkas `metadata.json` atau `meta.json` terdekat yang memiliki `"root": true`.
* **Opsi `--strict-codes`.** Mewajibkan pola penomoran ketat BPMN (`<Nama> (Level 0)` beserta `P.<N>` pada Level 0, serta `P.<N> <Nama>` beserta `P.<N>.<n>` pada diagram detail). Secara bawaan, penomoran `P.<N>.<n>` otomatis ditegakkan bila judul *pool* memang memakai awalan `P.<N>`.
* **Kode keluar (*exit code*).** Nilai selain `0` menandakan terdapat kegagalan render (`FAIL`) atau temuan `LINT` yang harus diperbaiki.

---

## 6. Palet Warna Seragam

Seluruh jenis diagram memakai satu palet terpadu berbasis *BPMN in Color* (`bpmn-js-color-picker`). Diagram berkategori (*mindmap*, *pie*, *timeline*, *xychart*) memakai urutan warna baris 1 hingga 6.

| No | Peran Elemen | Isi (*Fill*) | Garis Tepi (*Stroke*) |
| :---: | :--- | :---: | :---: |
| 1 | Tugas, langkah, *state*, *class*, entitas, modul utama | `#BBDEFB` | `#0D4372` |
| 2 | Kejadian mulai, terminal awal, sistem atau layanan eksternal | `#C8E6C9` | `#205022` |
| 3 | *Gateway*, keputusan, kejadian antara atau *link*, basis data | `#FFE0B2` | `#6B3C00` |
| 4 | Kejadian akhir atau terminal selesai | `#FFCDD2` | `#831311` |
| 5 | Proses bersama yang dipanggil (*subProcess* bersama, `[[...]]`) | `#EDE7F6` | `#5E35B1` |
| 6 | Modul internal lain pada diagram arsitektur | `#EEEEEE` | `#616161` |
