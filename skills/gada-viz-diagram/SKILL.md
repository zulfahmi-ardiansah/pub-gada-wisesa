---
name: gada-viz-diagram
description: >-
  Membuat, memvalidasi (lint), dan merender diagram dokumentasi ke image.svg dari file sumber
  annotation.* maupun panduan diagram Mermaid inline. Mendukung diagram proses bisnis BPMN 2.0
  (Level 0 dan swimlane), UML use case (use2case), sequence diagram, arsitektur sistem dan alur integrasi,
  flowchart, serta seluruh ekosistem diagram Mermaid lainnya (state, class, ER, quadrantChart, mindmap,
  timeline, gantt, pie, xychart, journey, sankey, block, dan lainnya) dengan pemilihan jenis visualisasi
  yang paling tepat secara semantik, palet warna seragam, dan tata letak ELK. Gunakan saat memilih bentuk
  visualisasi terbaik, membuat, memperbaiki, menata ulang, atau merender ulang diagram.
---

# Gada Viz Diagram: Standar Pemilihan, Pembuatan, dan Rendering Diagram

Skill **`gada-viz-diagram`** memandu pemilihan bentuk visualisasi yang paling tepat secara semantik, penulisan sumber diagram, penerapan palet warna seragam, pemeriksaan *lint* otomatis, serta *pipeline* rendering ke `image.svg` dan *preview* PNG. Seluruh label diagram berbahasa Indonesia mengikuti kaidah bahasa dan istilah **`gada-wisesa`**.

---

## 1. Pemilihan Visualisasi Terbaik dan Mode Keluaran

### 1.1 Pemilihan Jenis Diagram Berdasarkan Semantik

Pilih bentuk diagram yang paling jujur mewakili struktur informasi dan paling ringan dipahami pembaca, bukan sekadar mengikuti satu pola tetap. Jangan memaksakan diagram rumit untuk logika sederhana, dan sebaliknya jangan mereduksi proses lintas peran yang kompleks menjadi kotak alur datar:

| Kebutuhan Komunikasi dan Semantik | Pilihan Visualisasi Terbaik | Alasan Semantik dan Batas Pemakaian |
| :--- | :--- | :--- |
| **Proses bisnis lintas peran (*cross-functional*)**, SOP multi-unit, serah terima (*handoff*), atau kepatuhan | **BPMN 2.0** ([references/bpmn.md](references/bpmn.md)) | Memisahkan tanggung jawab pelaku lewat *swimlane*, membedakan tugas manusia vs otomatis vs manual, serta memperjelas titik awal, keputusan, dan akhir proses. |
| **Logika keputusan sederhana**, validasi satu pelaku/sistem, atau alur perhitungan | ***Flowchart*** ([references/flowchart.md](references/flowchart.md)) | Cukup, ringkas, dan langsung terbaca tanpa beban notasi *pool*/*swimlane* BPMN yang berlebihan untuk alur tunggal. |
| **Cakupan kapabilitas dan batas sistem** (*siapa mengakses fungsi apa*) | **UML *Use Case*** ([references/usecase.md](references/usecase.md)) | Memetakan batas sistem (`<subject>`) beserta hubungan aktor manusia di kiri dan aktor sistem eksternal di kanan. |
| **Interaksi kronologis bolak-balik** (*request-response*) antar-aktor, antarmuka, dan sistem | ***Sequence Diagram*** ([references/sequence.md](references/sequence.md)) | Menampilkan urutan waktu, respons sistem, serta percabangan interaksi (`alt`, `opt`, `loop`) yang tidak tampak pada *flowchart*. |
| **Topologi komponen & pihak ketiga** vs **urutan tahapan pertukaran datanya** | **Arsitektur Sistem** atau **Alur Integrasi** ([references/integration.md](references/integration.md)) | Arsitektur (`subgraph Platform`) memetakan siapa terhubung ke siapa; alur integrasi memetakan urutan langkah pemrosesan datanya. |
| **Siklus hidup status entitas** (`Draf` → `Ditinjau` → `Disetujui`) | ***State Diagram*** (`stateDiagram-v2`, [references/other-diagrams.md](references/other-diagrams.md)) | Berfokus pada kondisi objek dan peristiwa pemicu perubahan status, bukan langkah kerja petugas. |
| **Struktur domain objek atau skema relasi tabel** | ***Class* / ER Diagram** (`classDiagram`, `erDiagram`, [references/other-diagrams.md](references/other-diagrams.md)) | Memperlihatkan struktur atribut nyata dan kardinalitas antar-entitas secara presisi. |
| **Pemetaan prioritas, risiko, atau perbandingan 2 dimensi** (misalnya dampak vs upaya) | ***Quadrant Chart*** (`quadrantChart`, [references/other-diagrams.md](references/other-diagrams.md)) | Menempatkan kandidat dalam empat kuadran tindakan secara instan dalam sekali pandang. |
| **Semantik visual lain** ( jadwal/tonggak, peta konsep, proporsi, tren angka, perjalanan pengguna, aliran kuantitas, tata blok, percabangan Git) | **Ekosistem Mermaid Terbuka** (`timeline`, `gantt`, `mindmap`, `pie`, `xychart-beta`, `journey`, `sankey-beta`, `block-beta`, `architecture-beta`, `kanban`, `gitGraph`, dll.) | Anda **bebas memakai tipe diagram Mermaid lain** yang didukung Mermaid CLI selama paling sesuai dengan semantik data, mudah dipahami pembaca, dan tetap mematuhi kaidah visual skill ini. |

### 1.2 Mode Penggunaan (Rendered SVG vs Mermaid *Inline*)

1. **Mode publikasi dan diagram kompleks (*pipeline* `render.js` ke `image.svg`).** Wajib digunakan untuk diagram **BPMN 2.0** dan **UML *use case***, serta disarankan untuk dokumen ekspor cetak (Word, PDF, Quarto, MDX) atau ketika dibutuhkan palet warna seragam, verifikasi *lint*, dan *preview* visual PNG.
2. **Mode ringan (blok `mermaid` *inline*).** Untuk dokumen Markdown-native (GitHub, GitLab, Obsidian, catatan cepat) yang memiliki renderer Mermaid bawaan, tulis blok kode ```` ```mermaid ```` langsung pada halaman dengan tetap mematuhi pemilihan semantik, header ELK, keringkasan label, dan verifikasi visual PNG melalui `render.js --png`.

---

## 2. Tata Letak *File* Sumber (Mode Rendered SVG)

Pada mode rendered SVG, setiap diagram disimpan dalam folder tersendiri berisi satu *file* sumber dan satu hasil render:

```text
<nama-folder-diagram>/
├── annotation.bpmn | annotation.xml | annotation.txt
└── image.svg
```

*File* `annotation.*` merupakan satu-satunya sumber kebenaran (*single source of truth*). *File* `image.svg` selalu dihasilkan ulang oleh `scripts/render.js`, lalu ditautkan di Markdown sebagai *link* gambar (contoh: `![Diagram Proses Persetujuan](lampiran/1-persetujuan/image.svg)`). Apabila repositori kerja sudah memiliki konvensi folder lampiran tersendiri, ikuti struktur folder repositori tersebut sambil mempertahankan pasangan `annotation.*` dan `image.svg`.

| Jenis Diagram | *File* Sumber | Referensi | *File* Contoh |
| :--- | :--- | :--- | :--- |
| Proses bisnis BPMN 2.0 (Level 0 dan detail *swimlane*) | `annotation.bpmn` | [references/bpmn.md](references/bpmn.md) | [bpmn-level-0.bpmn](examples/bpmn-level-0.bpmn), [bpmn-process.bpmn](examples/bpmn-process.bpmn) |
| UML *use case* | `annotation.xml` | [references/usecase.md](references/usecase.md) | [usecase.xml](examples/usecase.xml) |
| *Sequence diagram* (alur kerja interaksi) | `annotation.txt` | [references/sequence.md](references/sequence.md) | [sequence.txt](examples/sequence.txt) |
| Arsitektur sistem dan alur integrasi | `annotation.txt` | [references/integration.md](references/integration.md) | [integration-architecture.txt](examples/integration-architecture.txt), [integration-flow.txt](examples/integration-flow.txt) |
| *Flowchart* (logika keputusan dan alur proses) | `annotation.txt` | [references/flowchart.md](references/flowchart.md) | [flowchart.txt](examples/flowchart.txt) |
| Diagram Mermaid lain (*state*, *class*, ER, *quadrant*, *mindmap*, *timeline*, *gantt*, *pie*, *xychart*, serta tipe Mermaid lainnya) | `annotation.txt` (atau `.mmd`) | [references/other-diagrams.md](references/other-diagrams.md) | [state.txt](examples/state.txt) |

Salin *file* contoh yang sesuai bila tersedia lalu sunting isinya. Untuk tipe Mermaid lain yang belum memiliki *file* contoh bawaan, susun sintaksis resminya secara bersih tanpa deklarasi tema atau warna manual agar palet otomatis `render.js` tetap bekerja seragam.

Setiap diagram Mermaid bertipe graf (`flowchart`, `graph`, `stateDiagram-v2`, `classDiagram`, `erDiagram`) menggunakan tata letak ELK melalui blok header di awal *file*, sedangkan `sequenceDiagram` dan diagram bertata letak khusus (*quadrantChart*, *mindmap*, *timeline*, *gantt*, *pie*, *xychart-beta*, *journey*, *sankey-beta*, *block-beta*, *gitGraph*, dan sejenisnya) tidak memakai header ini:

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

Opsi `--allow-scripts=puppeteer` mengizinkan Puppeteer mengunduh peramban Chromium bawaannya, sedangkan `use2case` dipasang dari GitHub. Skrip `scripts/render.js` secara otomatis mencari pustaka di `node_modules` lokal terdekat atau di `npm root -g`. Jalankan `node scripts/render.js --help` untuk melihat seluruh opsi CLI.

---

## 4. Alur Kerja Pembuatan Diagram

1. **Kumpulkan fakta dari sumber.** Setiap proses, langkah, peran, fungsi, sistem, status, dan objek data pada diagram harus berasal dari dokumen sumber, kode, spesifikasi, atau halaman Markdown terkait. Apabila ada node yang belum memiliki sumber, tanyakan kepada pengguna terlebih dahulu.
2. **Baca seluruh referensi tipe diagram.** Buka dan pahami *file* pada `references/` yang sesuai sebelum menulis sumber diagram.
3. **Tulis *file* sumber.** Mulai dari contoh pada `examples/`. Gunakan label Bahasa Indonesia sesuai standar **`gada-wisesa`** dan glosarium proyek yang berlaku.
4. **Buat *preview* PNG dan periksa visual.** Render PNG ke folder sementara agar `image.svg` belum berubah:

   ```bash
   node <skill-dir>/scripts/render.js --png <folder-sementara> [--main "<Nama Modul>"] [--strict-codes] <file-atau-folder>...
   ```

   Argumen berupa folder akan memindai seluruh *file* `annotation.*` di dalamnya. Buka setiap PNG yang dihasilkan, lalu periksa terhadap daftar periksa visual pada referensi terkait. Perbaiki sumber dan ulangi hingga hasil akhir menampilkan `0 lint issue(s)`, tanpa baris `FAIL`, dan seluruh PNG lolos pemeriksaan visual.
5. **Render SVG final.** Jalankan perintah yang sama tanpa `--png`. Setiap `image.svg` akan ditulis berdampingan dengan *file* sumbernya.
6. **Cocokkan ulang dengan halaman dokumen.** Pastikan setiap kode atau nomor langkah pada diagram (misalnya `P.2.1`, `I.3`, atau langkah bernomor) memiliki judul bagian yang sama persis pada halaman Markdown, dan seluruh *link* gambar valid.

Pekerjaan dinyatakan selesai apabila seluruh PNG *preview* telah diperiksa, eksekusi final berakhir dengan kode keluar `0` (`0 lint issue(s)` dan tanpa `FAIL`), `image.svg` telah terbentuk, dan seluruh kode diagram selaras dengan dokumen.

---

## 5. Perilaku Renderer dan Pemeriksaan *Lint*

* **Pewarnaan otomatis.** Untuk seluruh diagram Mermaid dan *use case*, warna diterapkan otomatis oleh `render.js` berdasarkan tema palet terpadu serta bentuk, label, dan posisi node. *File* sumber Mermaid tidak boleh memuat `%%{init}%%`, `classDef`, `class` (di luar `classDiagram`), maupun `style`. Khusus BPMN, atribut warna ditulis langsung pada setiap bentuk sesuai [references/bpmn.md](references/bpmn.md).
* **Cakupan pemeriksaan `LINT`.** Pemeriksaan otomatis memvalidasi jenis elemen BPMN, penamaan *pool*, warna dan ukuran elemen, *link event* tanpa panah keluar, batas sistem dan sisi aktor pada *use case*, header ELK pada graf, jenis panah dan partisipan `Sistem` pada *sequence*, batas panjang (maksimal 22 karakter) dan larangan tanda kurung pada label `quadrantChart`, larangan gaya/`%%{init}%%` manual pada Mermaid, larangan kata `Data` pada label panah arsitektur, serta pencocokan modul utama arsitektur. Kualitas tata letak (teks bertumpuk, panah bersilangan, label terpotong) hanya terlihat dari *preview* PNG.
* **Opsi `--main "<Nama Modul>"`.** Menentukan modul utama pada diagram arsitektur (`subgraph Platform`) agar diwarnai biru, sedangkan modul internal lain diwarnai abu-abu. Tanpa opsi ini, renderer mencoba membaca properti `name` dari *file* `metadata.json` atau `meta.json` terdekat yang memiliki `"root": true`.
* **Opsi `--strict-codes`.** Mewajibkan pola penomoran ketat BPMN (`<Nama> (Level 0)` beserta `P.<N>` pada Level 0, serta `P.<N> <Nama>` beserta `P.<N>.<n>` pada diagram detail). Secara bawaan, penomoran `P.<N>.<n>` otomatis ditegakkan bila judul *pool* memang memakai awalan `P.<N>`.
* **Kode keluar (*exit code*).** Nilai selain `0` menandakan terdapat kegagalan render (`FAIL`) atau temuan `LINT` yang harus diperbaiki.

---

## 6. Palet Warna Seragam

Seluruh jenis diagram memakai satu palet terpadu berbasis *BPMN in Color* (`bpmn-js-color-picker`). Diagram berkategori (*mindmap*, *pie*, *timeline*, *xychart*) memakai urutan warna baris 1 hingga 6.

| No | Peran Elemen | Isi (*Fill*) | Garis Tepi (*Stroke*) |
| :---: | :--- | :---: | :---: |
| 1 | Tugas, langkah, *state*, *class*, entitas, modul utama | `#BBDEFB` | `#0D4372` |
| 2 | Kejadian mulai, terminal awal, sistem atau layanan eksternal | `#C8E6C9` | `#205022` |
| 3 | *Gateway*, keputusan, kejadian antara atau *link*, *database* | `#FFE0B2` | `#6B3C00` |
| 4 | Kejadian akhir atau terminal selesai | `#FFCDD2` | `#831311` |
| 5 | Proses bersama yang dipanggil (*subProcess* bersama, `[[...]]`) | `#EDE7F6` | `#5E35B1` |
| 6 | Modul internal lain pada diagram arsitektur | `#EEEEEE` | `#616161` |
