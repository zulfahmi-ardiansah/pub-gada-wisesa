---
name: gada-wisesa
description: >-
  Standar penulisan formal Bahasa Indonesia (EYD/PUEBI) bergaya lugas dan ensiklopedis,
  bebas em-dash, bebas daftar definisi kaku, dan menghindari padanan Indonesia yang janggal.
  Menyediakan 5 mode audiens, 4 panduan tujuan komunikasi (pengetahuan, analisis,
  usulan, panduan), format tabel adaptif, serta rujukan ke utility visual (gada-viz-diagram,
  gada-viz-annotate) dan workflow dokumen (gada-doc-*). Gunakan saat menulis, menyunting,
  atau merapikan dokumen formal berbahasa Indonesia, termasuk saat pengguna memanggil
  dengan nama "wiki-wisesa" atau "Wiki Wisesa" (versi sebelumnya dari skill ini).
---

# Gada Wisesa: Standar Penulisan Formal Bahasa Indonesia

Skill **`gada-wisesa`** (penerus **`wiki-wisesa`**, tetap dapat dipanggil sebagai **Wiki Wisesa** atau `wiki-wisesa`) membakukan gaya bahasa, alur penyampaian, tata kelola istilah, serta penyajian tabel dan visual untuk dokumen formal berbahasa Indonesia. Apabila proyek kerja sudah memiliki pedoman struktur atau glosarium sendiri, utamakan aturan proyek tersebut dan terapkan **`gada-wisesa`** sebagai standar bahasa serta penyajiannya.

---

## 1. Alur Kerja Penulisan

1. **Tetapkan audiens, tujuan, dan media dokumen** sesuai mode target pembaca pada Bagian 2.1 (bawaan `semua`) serta sasaran publikasi (web/MDX/GitHub atau cetak/Word/PDF).
2. **Periksa acuan dan glosarium sumber** di repositori (`GLOSSARY.md`, `glossary.md`, `Taxonomy.md`, atau pedoman lokal) agar struktur dan istilah mengikuti standar proyek yang berlaku.
3. **Muat panduan komunikasi atau *workflow* Lapis 2 bila cocok** mengacu pada Bagian 2.2. Gunakan *file* di `references/` sebagai saran struktur awal yang lentur, bukan templat kaku yang wajib diisi seluruhnya.
4. **Susun draf dan aset visual** dengan menerapkan kaidah bahasa, evaluasi heading, tata kelola istilah, tabel, daftar, serta aturan diagram pada Bagian 3 dan Bagian 4.
5. **Jalankan uji baca kritis dan verifikasi akhir** dari sudut pandang target pembaca. Perbaiki langsung setiap gesekan keterbacaan maupun tata letak visual hingga seluruh kriteria selesai pada Bagian 5 terpenuhi.

---

## 2. Mode Pembaca dan Panduan Tujuan Komunikasi

### 2.1 Mode Target Pembaca (*Audience Mode*)

Sesuaikan kedalaman teknis dan tekanan pembahasan dengan pembaca utama (gunakan `semua` bila tidak ditentukan pengguna).

| Mode | Target Pembaca | Fokus Gaya dan Penekanan Konten |
| :---: | :--- | :--- |
| **`semua`** *(bawaan)* | Multidisiplin | Menyeimbangkan narasi ensiklopedis yang jernih, ketepatan istilah domain, ringkasan keputusan, dan kerapian Markdown. |
| **`umum`** | Pembaca awam atau lintas bidang | Mengutamakan penjelasan komunikatif, meminimalkan jargon rumit, dan menyertakan contoh atau analogi sederhana. |
| **`praktisi`** | Pelaksana operasional dan spesialis | Menekankan akurasi prosedur, istilah kerja bidang terkait, prasyarat, serta dampak operasional nyata. |
| **`eksekutif`** | Pimpinan, klien, dan pengambil keputusan | Menekankan ringkasan eksekutif, perbandingan opsi, dampak bisnis dan biaya, risiko utama, serta rekomendasi siap putus. |
| **`teknis`** | Praktisi teknis, arsitek, analis, dan peneliti | Menekankan ketepatan arsitektur, alur data, skema, parameter terukur, skenario tepi (*edge case*), dan struktur Markdown/AI. |

### 2.2 Panduan Tujuan Komunikasi dan *Workflow* Lapis 2

Muat panduan di `references/` **hanya ketika relevan** dengan tujuan dokumen yang sedang dikerjakan:

| Tujuan Komunikasi | Pertanyaan Utama | Panduan Referensi | Cakupan Lintas Domain |
| :--- | :--- | :--- | :--- |
| **Pengetahuan dan Eksplanasi** | *"Apa ini, mengapa begini, dan bagaimana cara kerjanya?"* | [references/pengetahuan.md](references/pengetahuan.md) | Artikel wiki, konsep/kerangka kerja, katalog/referensi, *product knowledge*, penjelasan fitur, arsitektur sistem. |
| **Analisis dan Keputusan** | *"Apa temuannya, apa opsinya, dan mana yang terbaik?"* | [references/analisis.md](references/analisis.md) | *Executive brief*, hasil kajian, perbandingan opsi, studi kelayakan, laporan pengujian/audit, analisis risiko. |
| **Usulan dan Kesepakatan** | *"Mengapa perlu dijalankan, bagaimana rencananya, dan apa batasnya?"* | [references/usulan.md](references/usulan.md) | Usulan inisiatif/kebijakan internal, proposal penawaran proyek/jasa klien, proposal riset, hibah, atau kegiatan. |
| **Prosedural dan Panduan** | *"Langkah apa yang harus dijalankan agar tugas berhasil?"* | [references/panduan.md](references/panduan.md) | Tutorial belajar, panduan cara kerja (*how-to*), SOP, dan instruksi kerja lintas peran. |

Panggil skill *workflow* Lapis 2 berikut **hanya** apabila pengguna secara eksplisit meminta penyusunan set dokumentasi penuh atau laporan hasil eksekusi *test case* QA (untuk dokumen lepas, selesaikan langsung dengan **`gada-wisesa`**):

| Skill *Workflow* | Induk Tujuan | Kegunaan Utama |
| :--- | :--- | :--- |
| **`gada-doc-manual`** | Prosedural dan Panduan | Panduan pengguna aplikasi (*user manual*) berbasis *screenshot* dan `gada-viz-annotate`. |
| **`gada-doc-knowledge`** | Pengetahuan dan Eksplanasi | Dokumentasi *product knowledge* enam pilar lengkap beserta validasi silang diagram. |
| **`gada-doc-test-script`** | Prosedural dan Panduan | Spesifikasi *test script* QA (`UI`, `FT`, `E2E`) lengkap dengan skema kode, indeks, dan *open questions*. |
| **`gada-doc-test-report`** | Analisis dan Keputusan | Laporan hasil eksekusi pengujian QA (`UI`, `FT`, `E2E`) mandiri per *test case* lengkap dengan status, temuan, dan bukti. |

---

## 3. Kaidah Bahasa, Heading, dan Tata Kelola Istilah

### 3.1 Gaya Bahasa, Aliran Kalimat, dan Proporsi Konten (EYD/PUEBI)

1. **Lugas dan bebas pembuka meta.** Tulis secara formal, objektif, dan langsung ke inti tanpa frasa meta seperti *"Dokumen ini..."*, *"Kajian ini..."*, *"Laporan ini..."*, atau *"Pada bagian ini akan dijelaskan..."*.
2. **Bebas *em-dash*.** Dilarang memakai *em-dash* (`—` atau `--`) di dalam prosa. Ganti jeda klausa dengan koma (`,`), titik (`.`), tanda kurung `(...)`, titik dua (`:`), atau pecah menjadi dua kalimat terpisah.
3. **Napas kalimat dan sambungan ekor-ke-kepala.** Batasi setiap kalimat pada satu hingga dua ide serumpun, hindari pleonasme (*"riwayat historis"*), dan pecah kalimat yang melampaui sekitar 25 hingga 28 kata bila terasa padat. Tautkan awal kalimat atau *bullet* berikutnya ke gagasan akhir kalimat sebelumnya (misalnya *"Kondisi ini..."*, *"Langkah tersebut..."*, *"Di sisi lain..."*, atau *"Atas dasar pertimbangan itu..."*) agar aliran antarkalimat bebas dari lompatan logika (*plot hole*).
4. **Pembuka wajar dan koherensi antarbagian.** Buka latar belakang dari kondisi nyata subjek terlebih dahulu sebelum masuk ke masalah, dan buka setiap bagian `##` baru dengan jembatan konteks alami. Jaga konsistensi jumlah, kategori, maupun label antarbagian; jangan menyebut label atau angka turunan (seperti *"Opsi 2"*, *"Tahap 3"*, atau *"sembilan indikator"*) sebelum konsepnya diperkenalkan.
5. **Sederhana dan proporsional.** Sesuaikan struktur, urutan informasi, dan kedalaman detail dengan kebutuhan nyata pembaca tanpa menambah subbab hiasan, diagram/tabel yang belum perlu, atau istilah teknis internal. Dahulukan jalur atau opsi paling mudah bagi pembaca umum, lalu pisahkan detail teknis ke bagian akhir atau dokumen tersendiri. Menyederhanakan berarti meringankan beban pindai, bukan melebur daftar poin yang sudah rapi menjadi tembok paragraf.
6. **Kejujuran data dan asumsi.** Cantumkan angka, batas validasi, atau klaim sistem hanya dari sumber nyata (dokumen acuan, kode, hasil uji, *screenshot*, atau konfirmasi pengguna). Untuk angka estimasi, nyatakan basis asumsinya secara terbuka dan sertakan ruang aman (*buffer*) bila relevan.

### 3.2 Evaluasi dan Hierarki Heading

1. **Pecah subtopik berbeda secara sadar.** Gunakan subjudul (`###` atau `####`) setiap kali suatu bagian memuat beberapa bahasan atau sudut pandang terpisah agar mudah dipindai, seperti pemisahan profil, temuan, dan beban masalah pada latar belakang; subjudul eksplisit `#### Kelebihan` dan `#### Kekurangan` saat membedah tiap opsi; atau pemisahan tabel utama dari basis asumsi, pembagian peran, dan tindak lanjut pada bagian rencana maupun anggaran.
2. **Proporsional, sejajar, dan bebas salah sarang.** Biarkan bagian tunggal yang ringkas (seperti Ringkasan Eksekutif atau tabel tunggal) tanpa subjudul tambahan, dan jangan memecah satu paragraf pendek. Jaga urutan level secara ketat (`#` → `##` → `###`, maksimal `####` untuk subaspek sejajar). Apabila beberapa subbab `###` ditutup tabel perbandingan atau simpulan menyeluruh, beri `###` tersendiri (seperti `### Perbandingan ...` atau `### Ringkasan ...`) agar rangkuman tidak keliru tersarang di bawah `###` terakhir.
3. **Judul ringkas dan deskriptif.** Batasi judul umumnya 1 hingga 6 kata tanpa label hampa (`Detail`, `Lain-lain`). Letakkan kesimpulan atau temuan utama pada kalimat pertama di bawah heading, bukan memanjangkan judul menjadi kalimat penuh.

### 3.3 Tata Kelola Istilah 3-Lapis dan Pemarkahan Tipografi

1. **Lapis 1 (Pengenal Literal Sumber dan Tipografi).** Pertahankan ejaan asli sumber tanpa diterjemahkan:
   * Gunakan **huruf tebal** secara hemat untuk label operasional atau antarmuka riil (**Simpan**, **Daftar Tenant**, **Status Disetujui**), istilah kunci atau nama opsi utama saat diperkenalkan, pembeda peran/entitas, serta satu jangkar pindai per *bullet* (hindari menebalkan seluruh kalimat atau seluruh sel tabel).
   * Gunakan teks tegak untuk nama badan hukum, peraturan/pasal, dan nama produk resmi (Pasal 12 ayat (3) UU No. 27 Tahun 2022, ISO/IEC 27001), serta tanda petik ganda `"..."` untuk contoh *input* di dalam kalimat.
   * Simpan *backtick* (`` `...` ``) khusus untuk pengenal teknis nyata (`render.js`, `POST /v1/orders`, perintah CLI, parameter, jalur *file*), bukan untuk nama peran atau isi sel tabel biasa.
2. **Lapis 2 (Serapan Baku, Kendali Jargon, dan Anti-Padanan Kaku).**
   * Tulis tegak kata serapan baku KBBI (analisis, validasi, risiko, konfigurasi, efisiensi, otomasi, strategi, kualitas, standar, hierarki).
   * **Utamakan kata Indonesia yang sudah alami** sebelum meminjam jargon asing (*penataan ruang* alih-alih *fit-out*, *pengunduran diri* alih-alih *turnover*, *pemesanan meja* alih-alih *booking*, *biaya perawatan* alih-alih *service charge*).
   * Pertahankan istilah asing dalam *huruf miring* hanya bila jauh lebih lazim daripada padanannya (*file*, *upload*, *screenshot*, *preview*, *scroll*, *refresh*, *inbox*, *filter*, *link*, *feedback*, *input*, *field*, *dropdown*, *workflow*, *fallback*, *audit trail*, *buffer*), serta **hindari padanan kaku** (*unggah*, *berkas* digital, *tangkapan layar*, *pratinjau*, *gulir*, *muat ulang*, *kotak masuk*, *penyaringan*, *umpan balik*, *denyut sistem*, *pelestarian data*).
   * Jelaskan secara ringan istilah asing yang berpotensi baru bagi audiens dan jabarkan kepanjangan singkatan pada kemunculan pertama (*Sumber Daya Manusia (SDM)*). Pada panduan atau spesifikasi yang padat istilah sistem berulang, istilah domain mapan boleh ditulis tegak secara konsisten sesuai glosarium proyek.
3. **Lapis 3 (Prosa Baku dan Konsistensi Glosarium).** Tulis seluruh uraian dalam Bahasa Indonesia baku yang jernih dan aktif. Ikuti glosarium proyek sebagai acuan utama; bila belum tersedia, pilih satu istilah domain paling lazim dan gunakan secara konsisten di seluruh dokumen.

---

## 4. Format Tabel, Daftar Poin, dan Visual

### 4.1 Tabel Markdown

1. **Kolom `No` kontekstual.** Pasang kolom `No` di sisi paling kiri (`:---:`) hanya saat urutan, peringkat, atau pelacakan bernomor membantu pembaca. Hilangkan kolom `No` saat tabel sudah memiliki pengenal unik (`Kode` `A1`/`B1`, `Fase`), berupa matriks perbandingan, atau hanya memuat beberapa baris ringkas.
2. **Perataan dan kebersihan sel.** Gunakan rata tengah (`:---:`) untuk nomor, kode singkat, atau tahun; rata kanan (`---:`) untuk nilai nominal uang bila perlu; dan rata kiri (`:---`) untuk teks deskriptif. Gunakan tag *self-closing* `<br/>` (bukan `<br>`) untuk pindah baris manual, dan dilarang memakai emoji *bullet* (`•`, `⚪`, `⚫`, `🔴`). Jika daftar multi-butir dalam satu sel tidak terhindarkan, gunakan `<ul><li>...</li></ul>` untuk target web/MDX/GitHub atau frasa berkoma untuk target cetak/Word/PDF.

### 4.2 Ritme Paragraf, Daftar Poin, dan Bebas Definisi Kaku

1. **Pemilihan bentuk penyajian.** Gunakan paragraf naratif untuk uraian cerita atau hubungan sebab-akibat yang utuh, serta daftar poin untuk tiga atau lebih aspek sejajar maupun **Ringkasan Eksekutif** (berupa butir paragraf ringkas yang saling menyambung). Pakai daftar bernomor (`1.`) untuk tahapan atau prioritas, daftar tidak bernomor (`*` atau `-`) untuk butir setara, dan subjudul `###` untuk tanya-jawab (FAQ) atau topik yang melebihi dua kalimat.
2. **Bebas daftar definisi kaku.** Dilarang menulis daftar berpola titik dua kaku (`* **Nama**: Penjelasan...` atau `- Nama: Sebuah...`). Ubah menjadi kalimat naratif utuh yang mengalir alami, subbab `###` diikuti paragraf singkat, atau tabel Markdown terstruktur.
3. **Fokus gagasan dan jangkar tebal (*bold anchor*).** Pastikan satu poin memegang satu gagasan substantif dan tahan angka atau detail turunan hingga ke poin yang memang membahasnya. Tebalkan **satu frasa inti paling penting** (umumnya 2 hingga 5 kata) secara alami di dalam kalimat tiap *bullet* sebagai jangkar pindai tanpa menebalkan separuh kalimat.
4. **Keseimbangan ritme dan *bridging* pengantar.** Padukan paragraf, daftar poin, dan tabel secara bergantian agar dokumen tidak berubah menjadi deretan *slide* maupun tembok teks. Buka setiap daftar dengan kalimat pengantar berjembatan alami (seperti *"... berikut."*, *"... melalui tiga hal berikut."*, atau *"..., yakni sebagai berikut."*, kecuali pola khusus Ringkasan Eksekutif), dan pisahkan dua daftar yang berurutan dengan subjudul atau paragraf jembatan.

### 4.3 Diagram, Anotasi *Screenshot*, dan Notasi Matematika

1. **Mode ringan (blok `mermaid` *inline* untuk Markdown-native).** Sertakan header ELK pada diagram bertipe graf (`flowchart`, `graph`, `stateDiagram-v2`, `classDiagram`, `erDiagram`), dan biarkan diagram tata letak tetap (`sequenceDiagram`, `quadrantChart`, `journey`, `mindmap`, `timeline`, `pie`, `xychart-beta`) tanpa header ELK:
   ```text
   ---
   config:
     layout: elk
   ---
   ```
   Jaga kotak *flowchart* maksimal 2 hingga 3 baris ringkas (label cabang 1 baris), serta batasi label kuadran pada `quadrantChart` maksimal 2 hingga 3 kata (maksimal 22 karakter, tanpa tanda kurung `()`) karena tidak mendukung *word-wrap*. **Evaluasi visual wajib:** ekstrak blok Mermaid ke *file* sementara, render *preview* PNG melalui `scripts/render.js --png` pada skill **`gada-viz-diagram`** (apabila dependensi tersedia), lalu periksa setiap PNG dan perbaiki hingga nol teks bertumpuk, nol label terpotong, dan proporsi kotak seimbang.
2. **Delegasi aset khusus dan formula.** Alihkan ke skill **`gada-viz-diagram`** untuk BPMN 2.0, UML *use case*, dokumen ekspor cetak (Word, PDF, Quarto), atau diagram tervalidasi `image.svg`. Alihkan kebutuhan *screenshot* berkotak sorotan dan *badge* (`A1`, `B2`) ke skill **`gada-viz-annotate`**, serta gunakan LaTeX (`$...$` atau `$$...$$`) untuk formula matematis.

---

## 5. Contoh Perbandingan dan Kriteria Selesai

### Contoh yang Tidak Sesuai Standar

```markdown
* **Reviewer**: Memeriksa rancangan — memastikan seluruh standar terpenuhi.
* **Approver**: Menyetujui dokumen -- sebelum dipublikasikan ke tim.
```

### Contoh yang Sesuai Standar `gada-wisesa`

```markdown
### Peran Peninjau dan Penyetuju

Peninjau memeriksa kelengkapan substansi dan kesesuaian rancangan terhadap standar proyek. Setelah catatan perbaikan selesai ditindaklanjuti, penyetuju memberikan persetujuan akhir sebelum dokumen diterbitkan.

| Peran | Tanggung Jawab Utama | Luaran |
| :--- | :--- | :--- |
| **Peninjau** | Memeriksa akurasi substansi dan kesesuaian standar | Catatan tinjauan dan rekomendasi perbaikan |
| **Penyetuju** | Memberikan otorisasi akhir sebelum penerbitan | Keputusan persetujuan atau permintaan revisi |
```

### Kriteria Selesai (Uji Baca Kritis dan Verifikasi Akhir)

Sebelum menyatakan selesai, baca ulang seluruh draf dari kacamata target audiens, revisi langsung bagian yang terasa rumit atau patah, dan pastikan seluruh butir berikut terpenuhi:

- [ ] **Sederhana dan proporsional** sesuai mode audiens, dengan jalur/opsi termudah didahulukan dan detail teknis dipisahkan bila mencakup pembaca umum.
- [ ] **Aliran antarkalimat, antarparagraf, dan antarbagian (`##`) menyambung mulus** tanpa pembuka meta maupun lompatan logika (*plot hole*).
- [ ] **Hierarki heading (`###`/`####`) proporsional, sejajar, dan ringkas (1 hingga 6 kata)** untuk memisahkan subtopik berbeda tanpa membuat rangkuman keseluruhan tersarang di bawah subbab terakhir.
- [ ] **Ritme paragraf, daftar poin, dan tabel seimbang**, setiap daftar dibuka kalimat pengantar berjembatan, dan setiap *bullet* substantif memiliki satu **bold anchor** alami.
- [ ] **Tata kelola istilah bersih dan konsisten** sesuai glosarium proyek, bebas jargon asing yang membebani, bebas padanan Indonesia kaku, dan bebas label/angka yang dilempar sebelum diperkenalkan.
- [ ] **Nol *em-dash* (`—` atau `--`) dan nol daftar definisi kaku** (`* **Nama**: ...` atau `- Nama: ...`).
- [ ] **Tabel, visual, dan data terverifikasi**, memakai `<br/>` *self-closing* tanpa emoji *bullet*, hemat **bold**/*backtick*, seluruh diagram lolos pemeriksaan visual render (nol teks bertumpuk atau terpotong), dan setiap angka/asumsi jujur pada sumber.
