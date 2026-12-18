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

Skill **`gada-wisesa`** (versi terbaru dari **`wiki-wisesa`**, sehingga tetap dapat dipanggil dengan nama **Wiki Wisesa** atau `wiki-wisesa`) membakukan gaya bahasa, alur penyampaian, tata kelola istilah, serta penyajian tabel dan visual untuk dokumen formal berbahasa Indonesia. Skill ini bersifat lintas domain dan lentur: apabila proyek kerja sudah memiliki pedoman struktur sendiri (misalnya aturan *test script*, struktur *product knowledge*, atau format instansi), ikuti struktur proyek tersebut dan terapkan **`gada-wisesa`** sebagai standar bahasa serta penyajiannya.

---

## 1. Alur Kerja Penulisan

1. **Pahami tujuan, audiens, dan media dokumen.** Tentukan mode target pembaca (bawaan `semua`), bentuk dokumen yang dibutuhkan, serta media tujuan (web/MDX/GitHub atau dokumen cetak/Word/PDF).
2. **Periksa aturan dan glosarium sumber.** Cari pedoman penulisan, glosarium (`GLOSSARY.md`, `glossary.md`, `Taxonomy.md`), atau dokumen acuan yang sudah ada di proyek. Jika proyek punya aturan struktur dan istilah sendiri, utamakan acuan proyek tersebut.
3. **Buka panduan jenis dokumen bila perlu.** Apabila dokumen belum punya kerangka baku dan cocok dengan salah satu kondisi pada Bagian 3, baca panduan di `references/` sebagai **saran struktur awal dan gaya penyajian** (bukan templat kaku yang wajib diisi seluruh bagiannya).
4. **Tulis konten sesuai kaidah inti.** Terapkan gaya kalimat efektif, evaluasi struktur heading, penataan istilah 3-lapis, dua pantangan wajib, serta aturan tabel dan visual pada Bagian 4 hingga Bagian 6.
5. **Delegasikan aset visual khusus bila dibutuhkan.**
   * Panggil skill **`gada-viz-diagram`** apabila dokumen membutuhkan BPMN 2.0, UML *use case*, dokumen ekspor cetak, atau diagram tervalidasi berformat `image.svg`.
   * Panggil skill **`gada-viz-annotate`** apabila dokumen membutuhkan *screenshot* dengan kotak sorotan dan *badge* kode bernomor berformat SVG.
6. **Tinjau kritis sebagai pembaca dan revisi.** Sebelum menyatakan selesai, baca ulang seluruh draf dari awal hingga akhir dengan kacamata target audiens. Kritisi secara jujur lalu perbaiki langsung tujuh hal berikut:
   * Kesederhanaan dan beban kognitif: tanyakan apakah ada bagian, istilah internal, diagram, atau format padat yang justru membingungkan pembaca. Jika ada, pangkas, urutkan dari opsi yang paling mudah, atau pisahkan detail teknis ke bagian belakang maupun dokumen tersendiri.
   * Sambungan dan aliran antarkalimat serta antarparagraf agar tidak terasa patah-patah, terpisah, atau menyisakan lompatan logika (*plot hole*). Pastikan setiap gagasan, jumlah opsi, istilah, atau topik baru pada suatu kalimat maupun paragraf selalu memiliki pijakan atau jembatan konteks dari kalimat dan paragraf sebelumnya, bukan muncul tiba-tiba tanpa pengantar.
   * Jembatan logis antarbagian (`##`) agar dokumen mengalir sebagai satu kesatuan utuh.
   * Kecukupan, hierarki, dan keringkasan heading: evaluasi apakah bagian yang memuat beberapa subtopik berbeda (seperti konteks berlapis, kelebihan dan kekurangan tiap opsi, asumsi vs catatan anggaran, atau keputusan vs tindak lanjut) sudah dipisah memakai subjudul (`###`/`####`) yang ringkas (umumnya 1 hingga 6 kata), sejajar, dan tidak membuat rangkuman keseluruhan keliru tersarang di bawah subbab terakhir.
   * Keseimbangan paragraf dan daftar poin: pastikan ritme dokumen tidak didominasi *bullet list* berturut-turut maupun tembok paragraf panjang, tiap daftar dibuka oleh kalimat pengantar berjembatan (*"... berikut."*, *"..., yakni:"*), dan tiap *bullet* memuat satu jangkar tebal (**bold**) pada inti gagasan secara alami.
   * Kemudahan istilah dan keterpahaman pembaca pertama kali: pastikan tidak ada jargon memusingkan, label internal yang muncul sebelum diperkenalkan (seperti tiba-tiba menyebut *"Opsi 2"* atau *"Tahap 3"*), maupun angka/detail turunan yang dilempar terlalu dini sebelum poin yang memang membahasnya.
   * Kualitas visual setiap diagram dan gambar: jangan pernah menganggap diagram selesai hanya karena sintaksisnya valid; periksa hasil rendernya secara visual (nol teks bertumpuk, nol label terpotong, proporsi kotak rapi).
7. **Verifikasi akhir.** Dokumen dinyatakan selesai hanya setelah tahap revisi editorial di atas lulus bersama seluruh daftar periksa pada Bagian 7.

---

## 2. Mode Target Pembaca (*Audience Mode*)

Sesuaikan kedalaman teknis dan tekanan pembahasan dengan pembaca utama. Jika pengguna tidak menyebut mode tertentu, gunakan mode bawaan `semua`.

| Mode | Target Pembaca | Fokus Gaya dan Penekanan Konten |
| :---: | :--- | :--- |
| **`semua`** *(bawaan)* | Multidisiplin | Menyeimbangkan kejernihan narasi ensiklopedis, ketepatan istilah domain, kejelasan ringkasan keputusan, serta kerapian struktur Markdown. |
| **`umum`** | Masyarakat awam atau pembaca lintas bidang | Mengutamakan penjelasan komunikatif ala ensiklopedia, meminimalkan jargon rumit, dan menyertakan contoh atau analogi sederhana. |
| **`praktisi`** | Pelaksana operasional dan spesialis domain | Menekankan akurasi prosedur, istilah kerja bidang terkait, prasyarat, serta dampak operasional nyata. |
| **`eksekutif`** | Pimpinan, klien, dan pengambil keputusan | Menekankan ringkasan eksekutif, perbandingan opsi, dampak bisnis dan biaya, risiko utama, serta rekomendasi yang langsung dapat diputuskan. |
| **`teknis`** | Praktisi teknis, arsitek, analis, dan peneliti | Menekankan ketepatan arsitektur, alur data, skema, parameter terukur, skenario tepi (*edge case*), serta kerapian struktur Markdown/AI. |

---

## 3. Panduan Tujuan Komunikasi (Opsional dan Fleksibel)

Panduan di `references/` dibagi berdasarkan **tujuan komunikasi pembaca** (bukan cetakan kaku per domain) sehingga tidak saling tumpang tindih. Setiap *file* menyajikan pola berpikir inti, kesalahan yang dihindari, dan variasi saran struktur awal lintas domain. Muat *file* terkait hanya ketika cocok dengan dokumen yang sedang dikerjakan.

| Tujuan Komunikasi | Pertanyaan yang Dijawab | Panduan Referensi | Cakupan Lintas Domain |
| :--- | :--- | :--- | :--- |
| **Pengetahuan dan Eksplanasi** | *"Apa ini, mengapa begini, dan bagaimana cara kerjanya?"* | [references/pengetahuan.md](references/pengetahuan.md) | Artikel wiki, konsep/kerangka kerja, katalog/referensi, *product knowledge*, penjelasan produk/fitur, arsitektur sistem. |
| **Analisis dan Keputusan** | *"Apa temuannya, apa opsinya, dan mana yang terbaik?"* | [references/analisis.md](references/analisis.md) | *Executive brief*, hasil kajian, perbandingan opsi, studi kelayakan, laporan pengujian/audit, analisis masalah dan risiko. |
| **Usulan dan Kesepakatan** | *"Mengapa ini perlu dijalankan, bagaimana rencananya, dan apa batasnya?"* | [references/usulan.md](references/usulan.md) | Usulan inisiatif/kebijakan internal, proposal penawaran proyek/jasa klien, proposal riset, hibah, atau kegiatan. |
| **Prosedural dan Panduan** | *"Langkah apa yang harus dijalankan agar tugas berhasil?"* | [references/panduan.md](references/panduan.md) | Tutorial belajar, panduan cara kerja (*how-to*), SOP, dan instruksi kerja lintas peran. |

### *Workflow* Produksi Dokumen (Lapis 2, Panggil Hanya Bila Benar-Benar Dibutuhkan)

Gunakan skill `gada-doc-*` **hanya** apabila pengguna secara eksplisit meminta penyusunan set dokumentasi penuh berikut. Untuk artikel lepas, proposal, kajian, atau penjelasan fitur singkat, cukup selesaikan langsung dengan **`gada-wisesa`** tanpa memicu Lapis 2:

| Skill *Workflow* | Induk Tujuan | Kegunaan Utama |
| :--- | :--- | :--- |
| **`gada-doc-manual`** | Prosedural dan Panduan | Menyusun panduan pengguna aplikasi (*user manual*) berbasis *screenshot* dan `gada-viz-annotate`. |
| **`gada-doc-knowledge`** | Pengetahuan dan Eksplanasi | Menyusun dokumentasi pengetahuan produk (*product knowledge*) enam pilar lengkap beserta validasi silang diagram. |
| **`gada-doc-test`** | Prosedural dan Panduan | Menyusun spesifikasi *test script* QA (`UI`, `FT`, `E2E`) lengkap dengan skema kode, indeks, dan *open questions*. |

---

## 4. Kaidah Bahasa, Struktur Heading, dan Tata Kelola Istilah

### 4.1 Gaya Bahasa, Aliran Kalimat, dan Proporsi Konten (EYD/PUEBI)

1. **Ragam formal, objektif, dan langsung ke inti.** Tulis secara lugas, deskriptif, dan komunikatif. Jangan membuka dokumen, poin, atau bagian dengan frasa meta seperti *"Dokumen ini..."*, *"Kajian ini..."*, *"Laporan ini..."*, atau *"Pada bagian ini akan dijelaskan..."*.
2. **Maksimal satu hingga dua ide per kalimat yang bernapas dengan sambungan ekor-ke-kepala.** Batasi setiap kalimat pada satu hingga dua ide yang serumpun, dan hindari kalimat majemuk bertingkat yang menjejalkan tiga hingga empat ide sekaligus (serta hindari pleonasme seperti *"riwayat historis"*). Jaga ritme napas pembaca: apabila sebuah kalimat melampaui sekitar 25 hingga 28 kata dan terasa padat tanpa jeda, pecah menjadi dua kalimat. Agar bacaan tetap mengalir dan tidak terasa terputus-putus, tautkan awal kalimat atau *bullet* berikutnya ke gagasan akhir kalimat sebelumnya (misalnya lewat rujukan *"Kondisi ini..."*, *"Langkah tersebut..."*, *"Di sisi lain..."*, atau *"Atas dasar pertimbangan itu..."*).
3. **Pembuka cerita wajar dan koherensi antarbagian.** Saat membuka bagian latar belakang atau konteks, mulai dari kondisi nyata subjek terlebih dahulu sebelum masuk ke masalah agar pembaca tidak merasa meloncat dingin. Jaga pula koherensi rujukan jumlah atau kategori antarbagian (jangan tiba-tiba menyebut *"sembilan indikator"* bila sebelumnya hanya memperkenalkan lima parameter), serta buka bagian `##` baru dengan jembatan konteks yang alami.
4. **Sederhana dan proporsional (jangan *overcomplicated*).** Susun struktur, urutan informasi, dan kedalaman detail sepadan dengan kebutuhan nyata pembaca. Hindari menambah subbab berlapis tanpa alasan (lihat aturan evaluasi heading pada Bagian 4.2), diagram hiasan, tabel syarat yang belum perlu, atau istilah teknis internal hanya agar dokumen terlihat lengkap. Dahulukan jalur yang paling mudah dipahami pembaca umum, lalu pisahkan detail teknis maupun skenario lanjutan ke bagian akhir atau dokumen tersendiri. Menyederhanakan tulisan berarti membuatnya lebih ringan dipindai tanpa membuang substansi penting, bukan melebur daftar poin yang sudah rapi menjadi blok paragraf panjang.
5. **Penebalan (**bold**) secara hemat dan konsisten.** Gunakan huruf tebal untuk penekanan istilah kunci, nama opsi utama saat diperkenalkan, aksi atau navigasi penting, pembeda peran atau entitas, serta satu frasa paling penting sebagai jangkar pindai (*anchor*) secara alami di dalam setiap *bullet point*. Hindari menebalkan seluruh kalimat atau seluruh isi sel tabel.
6. **Hemat penggunaan *backtick* (`` `...` ``).** Simpan *backtick* khusus untuk pengenal teknis nyata seperti nama *file*, perintah CLI, kode program, parameter, atau jalur direktori. Untuk nama peran, contoh *input* di dalam kalimat (pakai tanda petik ganda `"..."`), atau isi sel tabel biasa, gunakan teks biasa atau **bold** seperlunya.
7. **Kejujuran data dan asumsi.** Cantumkan angka, batas validasi, atau pernyataan sistem hanya dari sumber nyata (dokumen acuan, kode, hasil pengujian, *screenshot*, atau konfirmasi pengguna). Jika suatu angka merupakan estimasi awal atau asumsi perencanaan, nyatakan secara terbuka basis asumsinya dan beri ruang aman (*buffer*) bila relevan.

### 4.2 Evaluasi dan Hierarki Heading

1. **Evaluasi kebutuhan subjudul secara sadar saat menulis.** Setiap kali sebuah bagian (`##` atau `###`) memuat lebih dari satu subtopik berbeda, perpindahan sudut pandang, atau blok informasi yang pembaca sering cari secara terpisah, pecah dengan subjudul (`###` atau `####`) agar mudah dipindai alih-alih menumpuk semuanya di bawah satu heading besar. Contoh pola pemecahan yang lazim dibutuhkan:
   * Bagian **Konteks atau Latar Belakang** yang memuat beberapa bahasan terpisah (misalnya profil kondisi berjalan, temuan okupansi atau survei, beban masalah, dan parameter evaluasi atau solusi usulan) dipecah memakai `###` sesuai tiap bahasan.
   * Bedah **Opsi atau Alternatif** (`### Opsi 1`, `### Opsi 2`) yang membahas mekanisme, perhitungan, keunggulan, dan keterbatasan dipisah memakai subjudul eksplisit seperti `#### Kelebihan` dan `#### Kekurangan` (serta `#### Perhitungan Kapasitas Ruang` bila ada rincian hitung tersendiri) agar mudah dibandingkan.
   * Bagian **Simulasi, Anggaran, Lingkup, atau Rencana** yang mencampur tabel utama dengan basis asumsi, catatan ketahanan, pembagian peran, indikator keberhasilan, atau keputusan dan tindak lanjut diberi `###` tersendiri untuk tiap blok.
2. **Proporsional, bukan memaksakan heading hias.** Apabila suatu bagian memang hanya memuat satu bahasan utuh yang ringkas (seperti Ringkasan Eksekutif, tabel perbandingan tunggal, atau tabel risiko tunggal), biarkan tanpa subjudul tambahan. Batasi kedalaman umumnya sampai `###` (atau maksimal `####` untuk subaspek sejajar seperti `#### Kelebihan` dan `#### Kekurangan`), dan jangan memecah satu paragraf pendek yang masih satu napas.
3. **Jaga hierarki sejajar dan cegah rangkuman tersarang keliru.** Susun tingkatan heading berurutan (`#` → `##` → `###` → `####`, tanpa melompati level) dan sejajar antarbagian yang setara. Apabila sebuah bagian `##` memiliki beberapa subbab `###` (misalnya beberapa kategori, sumber, atau opsi) lalu ditutup dengan tabel perbandingan atau simpulan yang merangkum keseluruhan subbab tersebut, beri subjudul `###` tersendiri (seperti `### Perbandingan ...` atau `### Ringkasan ...`) agar rangkuman itu tidak keliru tersarang di bawah subbab `###` terakhir.
4. **Judul heading ringkas dan deskriptif.** Jaga judul tetap ringkas (umumnya 1 hingga 6 kata, misalnya `#### Kelebihan` atau `### Lima Parameter Evaluasi`) dan langsung menggambarkan isi tanpa label hampa seperti `Detail` atau `Lain-lain`. Letakkan kesimpulan atau temuan utama pada kalimat pertama di bawah heading, bukan memanjangkan judul menjadi satu kalimat penuh.

### 4.3 Tata Kelola Istilah 3-Lapis dan Anti-Terjemah Kaku

1. **Lapis 1 (Nama Resmi dan Pengenal Literal Sumber).** Pertahankan teks yang wajib sama persis dengan sumber aslinya tanpa diterjemahkan atau diubah ejaannya:
   * Gunakan **huruf tebal** untuk label operasional atau antarmuka riil seperti nama menu, tombol, *field*, status resmi, atau nama formulir (**Simpan**, **Daftar Tenant**, **Status Disetujui**).
   * Gunakan teks literal tegak untuk nama badan hukum, nomor peraturan atau pasal, serta nama produk resmi (Pasal 12 ayat (3) UU No. 27 Tahun 2022, ISO/IEC 27001, PT Nusantara Logistik).
   * Gunakan *inline code* hanya untuk pengenal teknis atau jalur *file* (`render.js`, `POST /v1/orders`, `01-Open-Questions.md`).
2. **Lapis 2 (Kendali Jargon, Istilah Asing Lazim, dan Kata Serapan Baku).**
   * Kata serapan yang sudah baku di KBBI ditulis tegak (analisis, validasi, risiko, konfigurasi, efisiensi, otomasi, strategi, kualitas, standar, hierarki).
   * **Utamakan kata Indonesia yang sudah alami sebelum meminjam istilah asing.** Jangan menumpuk jargon asing atau teknis yang membebani pembaca apabila padanan Indonesianya sudah wajar dipakai sehari-hari (misalnya gunakan *penataan ruang* alih-alih *fit-out*, *pengunduran diri* alih-alih *turnover*, *pemesanan meja* alih-alih *booking*, *biaya perawatan* alih-alih *service charge*).
   * Pertahankan istilah asing dalam *huruf miring* hanya ketika memang jauh lebih lazim daripada padanannya (*file*, *upload*, *screenshot*, *preview*, *scroll*, *refresh*, *inbox*, *filter*, *link*, *feedback*, *input*, *field*, *dropdown*, *workflow*, *fallback*, *audit trail*, *buffer*). Apabila sebuah istilah asing berpotensi asing bagi audiens, jelaskan maknanya secara ringan saat pertama kali disebut. Jabarkan pula kepanjangan singkatan atau akronim pada kemunculan pertama (misalnya *Sumber Daya Manusia (SDM)* atau *Keselamatan dan Kesehatan Kerja (K3)*) sebelum memakai bentuk singkatnya.
   * **Hindari padanan Indonesia yang terasa kaku atau tidak lazim** dalam pemakaian sehari-hari, seperti *unggah*, *berkas* (untuk *file* digital), *tangkapan layar*, *pratinjau*, *gulir*, *muat ulang*, *kotak masuk*, *penyaringan*, *umpan balik*, *denyut sistem*, atau *pelestarian data*.
   * Pengecualian keterbacaan: pada panduan pengguna atau spesifikasi proyek yang sangat padat istilah sistem berulang, istilah domain mapan boleh ditulis tegak secara konsisten apabila glosarium atau aturan proyek menghendakinya.
3. **Lapis 3 (Prosa Formal Bahasa Indonesia).** Susun seluruh penjelasan konsep, perbandingan, argumentasi, dan langkah kerja dalam Bahasa Indonesia baku yang jernih dan aktif.

### 4.4 Konsistensi Glosarium

Apabila proyek memiliki glosarium (`glossary.md`, `GLOSSARY.md`, `Taxonomy.md`) atau daftar peran resmi, ikuti istilah tersebut sebagai acuan utama. Bila belum ada glosarium, pilih satu istilah yang paling lazim di domain terkait dan gunakan secara konsisten dari awal hingga akhir dokumen.

---

## 5. Pantangan Utama Penulisan

### 5.1 Bebas *Em-Dash*

Dilarang menggunakan *em-dash* (`—` atau `--`) di dalam prosa. Ganti jeda klausa dengan tanda koma (`,`), titik (`.`), tanda kurung `(...)`, titik dua (`:`), atau pecah menjadi dua kalimat terpisah.

### 5.2 Bebas Daftar Definisi Kaku

Dilarang menulis daftar berbutir berpola definisi bertitik dua kaku (`* **Nama**: Penjelasan...` atau `- Nama: Sebuah...`). Gunakan salah satu dari tiga bentuk berikut:

* Tulis tiap poin sebagai kalimat naratif utuh yang mengalir alami.
* Pecah menjadi subbab terstruktur (`### Judul Topik`) diikuti paragraf singkat.
* Sajikan dalam tabel Markdown terstruktur.

---

## 6. Format Tabel, Daftar, dan Visual

### 6.1 Tabel Markdown

1. **Kolom `No` bersifat kontekstual.** Gunakan kolom `No` di sisi paling kiri (`:---:`) saat urutan, peringkat, tahapan, atau daftar bernomor membantu pelacakan. Hilangkan kolom `No` saat tabel sudah memiliki pengenal unik (misalnya `Kode` `A1`/`B1` atau `Fase`), berupa matriks perbandingan, atau hanya memuat beberapa baris ringkas.
2. **Perataan dan kerapian sel.** Gunakan rata tengah (`:---:`) untuk nomor, kode singkat, atau angka tahun, rata kanan (`---:`) untuk nilai nominal uang/biaya bila perlu, dan rata kiri (`:---`) untuk teks deskriptif.
3. **Jeda baris `<br/>` dan kebersihan daftar di dalam sel.** Bila perlu pindah baris manual di dalam sel tabel atau label diagram, gunakan tag *self-closing* `<br/>` (bukan `<br>`). Dilarang memakai emoji *bullet* (`•`, `⚪`, `⚫`, `🔴`, atau `<br/>•`). Usahakan isi sel ringkas; bila daftar multi-butir dalam satu sel tetap diperlukan, gunakan `<ul><li>...</li></ul>` pada target web/MDX/GitHub dan frasa terpisah koma pada target cetak/Word/PDF.

### 6.2 Keseimbangan Paragraf dan Daftar Poin

* **Gunakan paragraf naratif** ketika gagasan saling terkait erat dalam uraian cerita atau penjelasan sebab-akibat yang utuh.
* **Gunakan daftar poin** ketika memaparkan tiga atau lebih aspek sejajar (seperti keunggulan, keterbatasan, prasyarat, catatan anggaran, atau langkah) yang terasa sesak bila ditumpuk dalam satu paragraf panjang, serta untuk **Ringkasan Eksekutif** agar mudah dipindai (dengan setiap butir tetap ditulis sebagai paragraf ringkas yang saling menyambung dari satu poin ke poin berikutnya). Jangan biarkan paragraf yang sesungguhnya berisi beberapa poin terpisah menggumpal tanpa jeda.
* **Gunakan daftar bernomor (`1.`, `2.`, `3.`)** untuk tahapan, urutan kronologis, atau prioritas, serta **daftar tidak bernomor (`*` atau `-`)** untuk butir setara tanpa urutan wajib. Untuk daftar tanya-jawab (FAQ) atau topik yang penjelasannya melebihi dua kalimat, gunakan subjudul `###` dengan paragraf terpisah agar lega dan mudah dipindai.
* **Pastikan setiap poin fokus, substantif, menyambung, dan punya jangkar tebal (*bold anchor*) secara hemat.** Satu poin memegang satu gagasan fokus; tahan angka atau detail pendukung yang tidak relevan hingga ke poin yang memang membahas dampak atau rinciannya. Tebalkan **satu frasa ringkas paling penting** (umumnya 2 hingga 5 kata berupa inti gagasan, angka penentu, atau dampak utama) secara alami di dalam kalimat tiap *bullet point* sebagai jangkar pindai, tanpa berlebihan menebalkan separuh kalimat maupun jatuh ke pola definisi bertitik dua kaku (`* **Nama**: ...`). Hindari poin dangkal yang hanya berupa label singkat tanpa menjelaskan maksud atau dampaknya, dan susun urutan poin secara logis dari awal hingga akhir.
* **Jaga keseimbangan ritme dan *bridging* pengantar daftar.** Padukan paragraf naratif, daftar poin, dan tabel secara bergantian agar bacaan terasa bernapas; hindari dokumen penuh *bullet list* berturut-turut seperti *slide* maupun deretan paragraf panjang tanpa jeda. Buka setiap daftar poin dengan kalimat pengantar yang berujung pada sinyal transisi alami yang bervariasi (seperti *"... berikut."*, *"... melalui tiga hal berikut."*, atau *"..., yakni sebagai berikut."*), bukan kalimat pernyataan datar yang berhenti tiba-tiba sebelum daftar (kecuali pola khusus seperti Ringkasan Eksekutif). Jangan menumpuk dua daftar poin berbeda berdempetan tanpa pemisah subjudul atau paragraf jembatan.

### 6.3 Diagram (*Dual-Mode* Adaptif)

1. **Mode ringan (blok `mermaid` *inline*).** Cocok untuk dokumen Markdown-native (GitHub, GitLab, Obsidian, wiki, laporan cepat). Sertakan header ELK pada diagram bertipe graf (`flowchart`, `graph`, `stateDiagram-v2`, `classDiagram`, `erDiagram`):
   ```text
   ---
   config:
     layout: elk
   ---
   ```
   Biarkan diagram bertata letak tetap (`sequenceDiagram`, `quadrantChart`, `journey`, `mindmap`, `timeline`, `pie`, `xychart-beta`) tanpa header ELK. Jaga label tetap ringkas agar tidak meluap: pada `quadrantChart` batasi label kuadran maksimal 2 hingga 3 kata (maksimal 22 karakter, tanpa tanda kurung `()`) karena tidak mendukung *word-wrap*, dan pada *flowchart* jaga tiap kotak maksimal 2 hingga 3 baris ringkas dengan label cabang satu baris.
   **Evaluasi visual wajib:** setiap kali membuat diagram Mermaid *inline*, ekstrak bloknya ke *file* sementara lalu render *preview* PNG melalui `gada-viz-diagram/scripts/render.js --png` (apabila dependensi tersedia) dan buka setiap PNG untuk memastikan nol teks bertumpuk, nol label terpotong, dan proporsi kotak seimbang. Perbaiki dan render ulang hingga lolos pemeriksaan visual.
2. **Mode publikasi atau diagram kompleks (`gada-viz-diagram`).** Alihkan ke skill **`gada-viz-diagram`** untuk BPMN 2.0, UML *use case*, dokumen ekspor cetak (Word, PDF, Quarto), atau diagram tervalidasi berformat `image.svg` dengan palet seragam dan *preview* PNG.

### 6.4 Anotasi *Screenshot* dan Notasi Matematika

* Alihkan kebutuhan *screenshot* beranotasi kotak sorotan dan *badge* (`A1`, `B2`) ke skill **`gada-viz-annotate`**.
* Gunakan notasi LaTeX (`$...$` atau `$$...$$`) untuk formula matematis.

---

## 7. Contoh Perbandingan dan Daftar Periksa Akhir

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

### Daftar Periksa Penyelesaian

- [ ] Draf telah dibaca ulang secara kritis dari sudut pandang target audiens dan direvisi hingga terasa mudah dipahami.
- [ ] Struktur, urutan pembahasan, dan kedalaman detail tetap sederhana serta proporsional (tidak *overcomplicated*), dengan opsi paling mudah didahulukan dan detail teknis dipisahkan bila mencakup pembaca umum.
- [ ] Kalimat satu menyambung alami ke kalimat berikutnya tanpa lompatan logika (*plot hole*), baik antarkalimat, antarparagraf, maupun saat berpindah bagian (`##`).
- [ ] Kebutuhan subjudul (`###`/`####`) sudah dievaluasi secara proporsional: subtopik berbeda terpisah jelas (termasuk kelebihan/kekurangan opsi dan pemecahan konteks berlapis), tidak ada rangkuman yang keliru tersarang di subbab terakhir, dan seluruh judul ringkas (umumnya 1 hingga 6 kata).
- [ ] Ritme paragraf dan daftar poin seimbang di seluruh dokumen, tiap daftar dibuka oleh kalimat pengantar berjembatan (*"... berikut."*, *"..., yakni:"*), dan setiap *bullet point* substantif dengan satu jangkar **bold** alami pada inti gagasannya.
- [ ] Istilah bersih dari jargon asing yang memusingkan, padanan Indonesia kaku, maupun rujukan label internal yang belum diperkenalkan kepada pembaca; glosarium dan mode audiens konsisten.
- [ ] Nol *em-dash* (`—` atau `--`) dan nol daftar definisi bertitik dua kaku (`* **Nama**: ...` atau `- Nama: ...`).
- [ ] Tabel rapi tanpa emoji *bullet*, memakai `<br/>` *self-closing* bila perlu, serta hemat **bold** dan *backtick*.
- [ ] Setiap diagram (baik *inline* maupun SVG) telah diverifikasi secara visual: nol label terpotong, nol teks bertumpuk, dan proporsi kotak rapi.
- [ ] Tidak ada angka, batas validasi, atau klaim faktual yang dikarang; asumsi perencanaan dinyatakan secara terbuka.
