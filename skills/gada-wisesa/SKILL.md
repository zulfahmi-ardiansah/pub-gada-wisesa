---
name: gada-wisesa
description: >-
  Standar penulisan formal Bahasa Indonesia (EYD/PUEBI) lintas domain untuk dokumen terstruktur:
  wiki, panduan pengguna, laporan atau executive brief, SOP, dan spesifikasi teknis (RFC/ADR).
  Menerapkan gaya ensiklopedis lugas, bebas em-dash, bebas daftar definisi kaku, model leksikal
  3-lapis, protokol glosarium, tabel adaptif, serta delegasi gada-diagram dan gada-annotate.
  Gunakan saat menulis, menyunting, atau meninjau dokumen formal berbahasa Indonesia.
---

# Gada Wisesa: Standar Penulisan Formal Bahasa Indonesia dan Dokumentasi Terstruktur

Skill **`gada-wisesa`** membakukan gaya bahasa, struktur penyajian, tata kelola terminologi, serta format tabel dan visual untuk dokumen berbahasa Indonesia berstandar tinggi. Standar ini bersifat lintas domain (*domain-agnostic*) dan berlaku untuk dokumen kebijakan, hukum, bisnis, keuangan, operasional, riset, maupun teknologi pada media web/MDX/GitHub hingga dokumen cetak/Word/PDF.

---

## 1. Alur Kerja Penulisan

Jalankan enam langkah berikut secara berurutan setiap kali menyusun atau menyunting dokumen:

1. **Tetapkan konteks dokumen.** Identifikasi mode target pembaca (bawaan `semua`), profil dokumen yang sesuai, serta media keluaran (web/MDX/GitHub atau cetak/Word/PDF/Markdown polos).
2. **Muat profil dokumen yang relevan.** Apabila dokumen termasuk salah satu kategori pada Bagian 3, baca seluruh berkas referensi profilnya sebelum menyusun kerangka.
3. **Periksa glosarium dan konvensi sumber.** Telusuri folder kerja dan repositori untuk menemukan kamus istilah organisasi atau instansi, daftar definisi pada regulasi atau kontrak, pedoman tata naskah, maupun berkas seperti `GLOSSARY.md` dan `Taxonomy.md`. Jadikan istilah resmi sumber sebagai rujukan utama.
4. **Susun konten sesuai kaidah inti.** Terapkan kaidah bahasa, Model Leksikal 3-Lapis, dua pantangan utama, serta standar tabel dan visualisasi pada Bagian 4 hingga Bagian 6.
5. **Delegasikan aset visual khusus bila diperlukan.**
   * Gunakan skill **`gada-diagram`** apabila dokumen memerlukan BPMN 2.0, UML *use case*, dokumen publikasi/cetak, atau diagram tervalidasi berformat `image.svg`.
   * Gunakan skill **`gada-annotate`** apabila dokumen memerlukan tangkapan layar (*screenshot*) dengan kotak sorotan dan *badge* kode bernomor berformat SVG.
6. **Jalankan verifikasi akhir.** Pekerjaan dinyatakan selesai apabila seluruh daftar periksa pada Bagian 7 dan daftar periksa profil terkait (jika aktif) terpenuhi tanpa pelanggaran.

---

## 2. Mode Target Pembaca (*Audience Mode*)

Sesuaikan kedalaman analisis dan pilihan kosakata menurut target pembaca utama dokumen. Gunakan mode bawaan `semua` apabila pengguna tidak menetapkan mode khusus.

| Mode | Target Pembaca | Fokus Gaya dan Penekanan Konten |
| :---: | :--- | :--- |
| **`semua`** *(bawaan)* | Multidisiplin | Menyeimbangkan kejernihan narasi ensiklopedis, ketepatan istilah domain, ringkasan keputusan, serta kerapian struktur Markdown. |
| **`umum`** | Masyarakat awam atau pembaca lintas bidang | Mengutamakan penjelasan ensiklopedis yang komunikatif, meminimalkan jargon berbelit, dan menyertakan contoh atau analogi jernih. |
| **`praktisi`** | Pelaksana operasional dan spesialis domain | Menekankan akurasi prosedur, kepatuhan istilah baku bidang terkait, prasyarat kerja, dan alur operasional nyata. |
| **`eksekutif`** | Pimpinan, manajemen, dan pengambil keputusan | Menekankan ringkasan eksekutif, matriks keputusan, dampak bisnis, efisiensi biaya, risiko, dan tabel perbandingan ringkas. |
| **`teknis`** | Spesialis teknis mendalam lintas bidang (insinyur, arsitek sistem, peneliti, analis kuantitatif atau hukum teknis) | Menekankan ketepatan hierarki heading, presisi spesifikasi, model atau skema data, parameter formal, perilaku tepi (*edge case*), serta keterbacaan bagi sistem AI/RAG. |

---

## 3. Profil Dokumen Khusus (*Progressive Disclosure*)

Muat berkas profil yang relevan **hanya ketika** dokumen yang dikerjakan cocok dengan kategorinya. Apabila suatu aturan profil lebih spesifik daripada aturan umum di berkas ini (misalnya format tabel formulir atau metadata wajib), aturan profil tersebut menjadi acuan utama dokumen.

| Kondisi Dokumen | Berkas Referensi | Cakupan Utama |
| :--- | :--- | :--- |
| Artikel ensiklopedis, kebijakan internal, katalog, atau basis pengetahuan | [references/wiki.md](references/wiki.md) | Metadata kesegaran, pola konsep vs referensi, pembuka tiga unsur, rujuk silang, dan keterbacaan AI/RAG. |
| Panduan pengguna aplikasi atau perangkat lunak | [references/user-manual.md](references/user-manual.md) | Rekonstruksi prosedur berbasis bukti layar, struktur tugas/langkah, tabel ringkasan dan formulir, serta integrasi `gada-annotate`. |
| Laporan formal, kajian evaluasi, proposal keputusan, atau *executive brief* | [references/laporan.md](references/laporan.md) | Piramida terbalik (*BLUF*), varian *brief* vs kajian lengkap, integritas data tiga unsur, serta matriks keputusan dan risiko. |
| Prosedur operasional standar (SOP), instruksi kerja, atau alur proses bisnis | [references/sop.md](references/sop.md) | Identitas kendali SOP, pemetaan peran, pola kalimat aktif berpelaku, eskalasi, serta sinkronisasi BPMN via `gada-diagram`. |
| Spesifikasi teknis sistem/perangkat lunak, dokumen arsitektur, RFC, atau ADR | [references/spesifikasi-teknis.md](references/spesifikasi-teknis.md) | Kata kunci normatif, sasaran vs *non-goals*, kontrak data/antarmuka, mode kegagalan, *trade-off* ADR, dan tabel `TBD`. |

---

## 4. Kaidah Bahasa, Terminologi, dan Glosarium

### 4.1 Bahasa Indonesia Baku dan Kalimat Efektif (EYD/PUEBI)

1. **Ragam formal dan ensiklopedis.** Tulis secara objektif, lugas, deskriptif, dan komunikatif dengan ejaan baku KBBI (misalnya `hierarki`, `risiko`, `analisis`, `kualitas`) tanpa bahasa santai maupun susunan akademis berbelit.
2. **Kalimat aktif dan langsung ke inti.** Utamakan kalimat tunggal atau kalimat majemuk setara yang hemat kata. Langsung masuk ke substansi bahasan tanpa kalimat basa-basi pembuka seperti *"Pada bagian ini akan dijelaskan secara rinci mengenai..."*.
3. **Penekanan selektif dengan huruf tebal.** Gunakan huruf tebal hanya untuk istilah kunci, artefak literal Lapis 1 operasional, atau label penting agar mata pembaca cepat memindai struktur informasi.
4. **Integritas data dan anti-spekulasi.** Cantumkan angka, tanggal, batas validasi, atau metrik hanya apabila bersumber langsung dari dokumen sumber, regulasi, data empiris, hasil observasi, kode, tangkapan layar, atau konfirmasi pengguna. Apabila data kuantitatif tidak tersedia, sampaikan keterangan kualitatif yang terukur tanpa mengarang angka.

### 4.2 Model Leksikal 3-Lapis dan Aturan Anti-Terjemah Kaku

Terapkan pembagian tiga lapis berikut agar istilah lintas domain tetap presisi sekaligus alami dibaca:

1. **Lapis 1 (Artefak Literal dan Pengenal Sumber / *Verbatim Source Artifacts*).** Kutip segala teks, nama resmi, kode, atau pengenal secara sama persis karakter demi karakter sesuai sumber asli tanpa diterjemahkan atau diubah ejaannya. Petakan pemformatannya menurut sifat artefak:

| Sifat Artefak Lapis 1 | Format Baku | Contoh Lintas Domain |
| :--- | :--- | :--- |
| Label operasional, nama formulir atau program resmi, judul tombol/menu, dan status resmi | **Huruf tebal** | **Formulir SPT 1770**, **Status Disetujui**, **Simpan** |
| Kode pengenal alfanumerik, nomor dokumen berkode, *endpoint*, nama berkas, parameter, dan perintah | *Inline code* | `Akun 521211`, `ISO 9001:2015`, `POST /v1/orders` |
| Nomor pasal atau peraturan, nama badan hukum, nomenklatur dokumen sumber, dan kode standar dalam prosa | Teks literal tegak | Pasal 12 ayat (3) UU No. 27 Tahun 2022, PT Kereta Api Indonesia (Persero), Peraturan Menteri Keuangan Nomor 60/PMK.02/2021 |

2. **Lapis 2 (Istilah Domain dan Teknis Mapan).** Pertahankan istilah asing yang sudah lazim dipakai di bidangnya: hukum dan kebijakan (*force majeure*, *due diligence*), bisnis dan keuangan (*cash flow*, *audit trail*, *SLA*), operasional dan administrasi (*lead time*, *handoff*), serta teknologi (*workflow*, *idempotency*).
   * Kata serapan baku KBBI (analisis, validasi, risiko, konfigurasi, efisiensi, otomasi) ditulis tegak.
   * Istilah asing yang belum diserap baku dalam KBBI dicetak miring (*italics*) pada prosa umum.
   * Pengecualian cetak tegak hanya berlaku pada dokumen padat istilah berulang sesuai konvensi profil atau glosarium proyek dengan konsistensi penuh dari awal hingga akhir dokumen.
3. **Lapis 3 (Prosa Naratif dan Prosedural).** Susun seluruh penjelasan konsep, alasan keputusan, langkah kerja, dan dampak operasional dalam Bahasa Indonesia formal yang aktif, lugas, dan bebas terjemahan kaku:

| Bidang | Terjemahan Kaku yang Dihindari | Bentuk Baku Sesuai Standar |
| :--- | :--- | :--- |
| Hukum dan kebijakan | *"ketekunan yang semestinya"* untuk *due diligence* | Pertahankan *due diligence* atau gunakan padanan resmi glosarium (uji tuntas). |
| Operasional dan bisnis | *"waktu memimpin"* untuk *lead time*; *"lintasan periksa"* untuk *audit trail* | Pertahankan *lead time* dan *audit trail* secara konsisten. |
| Teknologi | *"denyut jantung sistem"* untuk *heartbeat*; *"kunci mati"* untuk *deadlock* | Pertahankan *heartbeat* dan *deadlock* di dalam prosa Bahasa Indonesia aktif. |

### 4.3 Protokol Glosarium dan Konvensi Sumber

1. **Utamakan sumber proyek atau organisasi.** Apabila terjadi benturan antara kamus umum dan artefak literal dokumen sumber atau glosarium proyek/organisasi (`GLOSSARY.md`, `Taxonomy.md`, kamus istilah instansi), istilah resmi sumber selalu diutamakan.
2. **Satu konsep satu istilah.** Apabila belum ada glosarium baku, pilih satu istilah paling lazim di domain terkait dan gunakan secara seragam dari awal hingga akhir dokumen.
3. **Sertakan subbab glosarium untuk dokumen panjang.** Pada dokumen panjang yang memperkenalkan banyak singkatan atau istilah khusus lintas unit, sediakan tabel glosarium ringkas di awal atau akhir dokumen.

---

## 5. Pantangan Utama Penulisan

Dua pantangan berikut berlaku mutlak pada seluruh profil dokumen:

### 5.1 Bebas *Em-Dash*

Gunakan tanda koma (`,`), titik (`.`), tanda kurung `(...)`, titik dua (`:`), atau pecah menjadi dua kalimat terpisah untuk jeda klausa di dalam prosa. Tanda baca *em-dash* (`—` atau `--`) dilarang muncul pada seluruh narasi dokumen.

### 5.2 Bebas Daftar Definisi Kaku

Sajikan rincian konsep melalui salah satu dari tiga pola alami berikut sebagai pengganti daftar berbutir berpola definisi kaku (`* **Istilah**: Penjelasan...` atau `- Nama: Sebuah...`):

* Tulis setiap butir sebagai kalimat naratif utuh yang mengalir alami (contoh: `* Tahap verifikasi memeriksa kelengkapan berkas sebelum pengajuan diteruskan ke peninjau.`).
* Pecah menjadi subbab terstruktur (`### Judul Topik`) yang diikuti paragraf naratif.
* Sajikan dalam tabel Markdown terstruktur yang memetakan nama entitas beserta penjelasannya.

---

## 6. Format Presentasi, Tabel, dan Visualisasi

### 6.1 Tabel Markdown

Gunakan tabel untuk perbandingan multi-parameter, pemetaan peran, kriteria evaluasi, struktur formulir, atau inventaris terstruktur.

1. **Kolom `No` bersifat kontekstual.** Sertakan kolom `No` di sisi paling kiri (`:---:`) apabila urutan, peringkat, tahapan, atau daftar bernomor membantu pelacakan. Hilangkan kolom `No` apabila tabel sudah memiliki pengenal unik (seperti `Nomor Pasal`, `Kode Akun`, `ID Risiko`, atau `Kode` seperti `A1`/`B1`), berupa matriks dua dimensi, atau hanya memuat perbandingan ringkas.
2. **Perataan dan kebersihan sel.** Gunakan perataan tengah (`:---:`) untuk nomor, kode singkat, atau angka tahun, dan rata kiri (`:---`) untuk teks deskriptif. Pertahankan penebalan selektif hanya pada label kunci.
3. **Jeda baris baku (`<br/>`).** Apabila perpindahan baris manual di dalam sel tabel atau label diagram diperlukan, selalu gunakan tag *self-closing* `<br/>` agar sah pada Markdown standar maupun MDX/Fumadocs, bukan `<br>`.
4. **Kebersihan daftar di dalam sel (adaptif menurut media).** Jaga isi sel tetap ringkas atau pecah menjadi beberapa baris bila terlalu padat. Dilarang memakai emoji *bullet* (`•`, `⚪`, `⚫`, `🔴`, atau `<br/>•`) di dalam sel tabel. Apabila daftar multi-butir dalam satu sel tetap diperlukan, gunakan `<ul><li>...</li></ul>` pada target web/MDX/GitHub, dan gunakan frasa terpisah koma atau rincian subbab pada target cetak/Word/PDF/Markdown polos.

### 6.2 Daftar Berurut dan Tidak Berurut

Gunakan daftar bernomor (`1.`, `2.`, `3.`) untuk langkah prosedural, urutan kronologis, atau tingkatan hierarki. Gunakan daftar tidak bernomor (`*` atau `-`) untuk kumpulan butir setara tanpa urutan wajib, dengan setiap butir ditulis sebagai kalimat atau frasa alami.

### 6.3 Diagram (*Dual-Mode* Adaptif)

1. **Mode ringan (blok `mermaid` inline).** Cocok untuk dokumentasi Markdown-native (GitHub, GitLab, Obsidian, wiki internal) yang mendukung renderer Mermaid bawaan.
   * Sertakan konfigurasi tata letak ELK di baris paling awal untuk diagram bertipe graf (`flowchart`, `graph`, `stateDiagram-v2`, `classDiagram`, `erDiagram`):
     ```text
     ---
     config:
       layout: elk
     ---
     ```
   * Biarkan diagram bertata letak tetap (`sequenceDiagram`, `quadrantChart`, `mindmap`, `timeline`, `pie`, `xychart-beta`) tanpa header ELK.
   * Tulis label `quadrantChart` tanpa tanda kurung `()` (misalnya `quadrant-2 PRIORITAS UTAMA`) agar tidak memicu galat sintaksis.
2. **Mode publikasi atau diagram kompleks (`gada-diagram`).** Alihkan pembuatan diagram ke skill **`gada-diagram`** apabila dokumen membutuhkan BPMN 2.0, UML *use case*, dokumen cetak/ekspor (Word, PDF, Quarto), atau diagram dengan palet seragam, pemeriksaan *lint*, dan pratinjau PNG yang disimpan sebagai `annotation.*` serta `image.svg`.

### 6.4 Anotasi Tangkapan Layar dan Notasi Matematika

* Delegasikan kebutuhan tangkapan layar aplikasi bersorotan kotak dan *badge* referensi (`A1`, `B2`) ke skill **`gada-annotate`**.
* Tulis persamaan matematis dengan notasi LaTeX (`$...$` untuk rumus sebaris dan `$$...$$` pada baris terpisah untuk rumus utama).

---

## 7. Contoh Perbandingan dan Daftar Periksa Penyelesaian

### Contoh yang Tidak Sesuai Standar

```markdown
* **Reviewer**: Memeriksa rancangan — memastikan seluruh standar terpenuhi.
* **Approver**: Menyetujui dokumen -- sebelum dipublikasikan ke tim.
```

### Contoh yang Sesuai Standar `gada-wisesa`

```markdown
### Peran Peninjau dan Penyetuju

Peninjau memeriksa kelengkapan substansi dan kesesuaian rancangan terhadap pedoman organisasi. Setelah seluruh catatan perbaikan ditindaklanjuti, penyetuju memberikan persetujuan akhir agar dokumen dapat diterbitkan.

| Peran | Tanggung Jawab Utama | Luaran |
| :--- | :--- | :--- |
| **Peninjau** | Memeriksa akurasi substansi dan kepatuhan standar | Catatan tinjauan dan rekomendasi perbaikan |
| **Penyetuju** | Memberikan otorisasi akhir sebelum penerbitan | Keputusan persetujuan atau pengembalian revisi |
```

### Daftar Periksa Penyelesaian

Pastikan seluruh kriteria berikut terpenuhi sebelum menyerahkan dokumen:

- [ ] Mode audiens, profil dokumen (jika relevan), dan glosarium sumber telah diterapkan secara konsisten.
- [ ] Nol *em-dash* (`—` atau `--`) di seluruh prosa dokumen.
- [ ] Nol daftar definisi kaku (`* **Nama**: ...` atau `- Nama: ...`) di seluruh dokumen.
- [ ] Model Leksikal 3-Lapis dipatuhi tanpa terjemahan kaku, dengan kata serapan KBBI tegak dan istilah asing non-KBBI miring konsisten.
- [ ] Tabel bersih tanpa emoji *bullet*, menggunakan `<br/>` *self-closing* bila perlu jeda baris, serta menggunakan kolom `No` hanya ketika penomoran relevan.
- [ ] Tidak ada angka, klaim faktual, batas validasi, atau pernyataan sumber yang dikarang di luar bukti terverifikasi.
