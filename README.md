# Gada Wisesa

![Skills](https://img.shields.io/badge/skills-7%20paket-0D4372?style=flat-square) ![Bahasa](https://img.shields.io/badge/bahasa-Indonesia%20(EYD)-205022?style=flat-square) ![Platform](https://img.shields.io/badge/platform-ChatGPT%20%E2%80%A2%20Claude%20%E2%80%A2%20Gemini%20%E2%80%A2%20Agen%20Coding-5E35B1?style=flat-square)

> **Menulis dokumen yang mengalir dan enak dibaca, termasuk oleh Anda sendiri.**

**Gada Wisesa** adalah kumpulan panduan penulisan (*skill*) untuk AI agar dokumen berbahasa Indonesia Anda rapi, lugas, dan mengalir. Anda dapat langsung memakainya di ChatGPT, Claude, Gemini Web, maupun aplikasi agen coding tanpa perlu memahami istilah teknis pemrograman.

Tulisan mentah dari AI sering terasa kaku seperti robot, bertele-tele, dan penuh istilah asing yang membingungkan. Kualitasnya pun kerap tidak konsisten: kadang terlalu singkat hingga maksudnya kurang jelas, kadang terlalu panjang tetapi bagian pentingnya justru terlewat. Gada Wisesa mengatasi hal tersebut dengan melatih AI menjaga kelengkapan isi, menyesuaikan gaya bahasa menurut pembacanya, memilih kata yang wajar, serta memeriksa ulang drafnya sebelum diserahkan kepada Anda.

Langsung menuju [Panduan Pemasangan](install/00-Langkah-Instalasi.md) atau lihat [Contoh Hasil](#3-contoh-hasil).

---

## 1. Perbedaan Hasil Tulisan

### Cuplikan Sebelum dan Sesudah

Perbedaan gaya bahasa dan kejelasan isi paling cepat terlihat saat AI diminta menulis topik yang sama, misalnya kajian perbandingan arsitektur monolitik dan *microservice*, tanpa dan dengan Gada Wisesa. Berikut dua cuplikan nyata dari hasil pengujian tersebut.

| Sebelum | Sesudah | Perbedaan |
| :--- | :--- | :--- |
| *"Monolit umumnya lebih hemat: lebih sedikit proses, lebih sedikit lalu lintas jaringan, dan tooling lebih sederhana. Microservice membutuhkan sumber daya tambahan untuk tiap layanan (overhead runtime), komponen pendukung seperti broker pesan, gateway, sistem observabilitas, dan lebih banyak database. Di sisi lain, penskalaan selektif dapat menekan biaya ketika beban sangat timpang antarbagian sistem."* | *"Perbandingan biaya bergantung pada tahap pertumbuhan. Pada tahap awal, monolit hampir selalu lebih murah; pada skala organisasi yang besar, microservice dapat lebih efisien karena mengurangi biaya koordinasi."* | Lugas, mengalir, dan jauh lebih ringkas. Pembaca langsung menangkap intinya tanpa dipusingkan kalimat panjang yang menjejalkan tumpukan istilah teknis di tengah paragraf (karena rinciannya dipisahkan rapi ke tabel). |
| *"Ini adalah titik di mana banyak organisasi meremehkan microservice. Debugging yang dulu cukup dengan membaca satu stack trace kini menjadi penelusuran lintas layanan, antrean, dan log yang berbeda."* | *"Kompleksitas operasional merupakan biaya terbesar microservice yang sering diremehkan. Mengelola satu aplikasi berbeda jauh dengan mengelola puluhan layanan yang masing-masing memiliki siklus hidup sendiri."* | Tidak memakai pola terjemahan kaku (*"Ini adalah titik di mana..."*) atau melempar istilah pemrograman (*debugging*, *stack trace*). Bahasanya wajar dan enak dibaca siapa saja. |

Bandingkan versi lengkapnya secara langsung pada [laporan tanpa Gada Wisesa](example/1a-Monolitik-vs-Microservice-Tanpa-Gada-Wisesa.md) dan [laporan dengan Gada Wisesa](example/1b-Monolitik-vs-Microservice-Dengan-Gada-Wisesa.md).

### Lima Hal yang Dijaga

Secara keseluruhan, dokumen yang disusun memakai Gada Wisesa menjaga lima hal utama berikut.

* Alur kalimat dibuat mengalir dengan membatasi setiap kalimat pada satu hingga dua ide yang saling menyambung. Hasilnya tidak terasa seperti kalimat panjang berbelit maupun deretan kalimat pendek yang terputus.
* Bahasa yang dipakai terasa wajar dan baku sesuai EYD, bebas dari pola kaku khas AI seperti kalimat pembuka bertele-tele, daftar definisi bertitik dua yang berulang, maupun terjemahan istilah yang janggal.
* Struktur tulisan mudah dipindai berkat judul bagian yang singkat, kesimpulan yang langsung muncul di awal pembahasan, serta data pembanding yang diringkas dalam tabel.
* Gaya penyampaian dan pilihan istilah otomatis menyesuaikan siapa target pembacanya, mulai dari pembaca umum, praktisi, pimpinan, hingga tim teknis.
* Setiap draf dibaca ulang oleh AI dari sudut pandang pembaca sebelum dinyatakan selesai, termasuk memeriksa kerapian diagram agar tidak ada teks yang bertumpuk.

---

## 2. Daftar Skill

Untuk kebutuhan menulis sehari-hari seperti kajian, proposal, artikel, laporan, atau panduan kerja, Anda cukup memakai satu skill utama yaitu **`gada-wisesa`**. Enam skill lainnya bersifat tambahan dan hanya perlu dipakai jika Anda membutuhkan bantuan gambar atau dokumentasi perangkat lunak.

| Kelompok | Nama Skill | Kegunaan |
| :--- | :--- | :--- |
| **Utama** | **`gada-wisesa`** | Menulis dan menyunting dokumen formal Bahasa Indonesia (kajian, proposal, artikel pengetahuan, dan panduan kerja). |
| **Visual (Opsional)** | **`gada-viz-diagram`** | Memilih bentuk visualisasi yang paling tepat dan menggambar diagram proses bisnis, alur kerja, maupun sistem agar rapi serta mudah dibaca. |
| **Visual (Opsional)** | **`gada-viz-annotate`** | Menambahkan kotak sorotan dan nomor panduan pada gambar *screenshot* secara otomatis. |
| **Dokumentasi Produk (Opsional)** | **`gada-doc-knowledge`** | Menyusun dokumentasi pengenalan dan cara kerja sebuah aplikasi secara terstruktur. |
| **Dokumentasi Produk (Opsional)** | **`gada-doc-manual`** | Menyusun panduan pengguna aplikasi langkah demi langkah lengkap dengan *screenshot*. |
| **Dokumentasi Produk (Opsional)** | **`gada-doc-test-script`** | Menyusun skenario pengujian aplikasi (*test script*) untuk tim penjaminan mutu (QA). |
| **Dokumentasi Produk (Opsional)** | **`gada-doc-test-report`** | Menyusun laporan hasil pengujian aplikasi per *test case*, lengkap dengan status, temuan, dan bukti *screenshot*. |

---

## 3. Contoh Hasil

Dua contoh dokumen berikut dibuat memakai Gada Wisesa. Setiap halaman juga menyertakan tautan pembanding ke versi tanpa Gada Wisesa pada bagian atas dokumennya.

| No | Jenis Dokumen | Contoh Topik | Gambaran Isi |
| :---: | :--- | :--- | :--- |
| 1 | Kajian dan Keputusan | [Perbandingan Arsitektur Monolitik dan *Microservice*](example/1b-Monolitik-vs-Microservice-Dengan-Gada-Wisesa.md) | Evaluasi struktur, skalabilitas, pengelolaan data, dan biaya kedua arsitektur, lengkap dengan opsi jalan tengah *modular monolith* serta strategi migrasi bertahap. |
| 2 | Usulan dan Kesepakatan | [Usulan Penggunaan AI dalam Penulisan Dokumen Kerja](example/2b-Usulan-AI-Penulisan-Dengan-Gada-Wisesa.md) | Rencana program percontohan tiga bulan di dua unit kerja beserta batasan ruang lingkup, tahapan pelaksanaan, mitigasi risiko, dan keputusan yang diminta. |

---

## 4. Cara Mulai Menggunakan

Anda tidak memerlukan perangkat tambahan apa pun untuk mulai menulis dengan Gada Wisesa.

* Bagi pengguna **Claude Desktop atau Claude.ai**, cukup unduh [dist/Gada-Wisesa.zip](dist/Gada-Wisesa.zip) lalu *upload* lewat menu **Plugins**. Ikuti panduan bergambar di [install/01-Claude-Web-Desktop.md](install/01-Claude-Web-Desktop.md).
* Bagi pengguna **Gemini Web** (`gemini.google.com`), unduh dan ekstrak [dist/Gada-Wisesa.zip](dist/Gada-Wisesa.zip) terlebih dahulu, lalu *upload* folder skill satu per satu lewat menu **Customize > Skills**. Ikuti panduan bergambar di [install/02-Gemini-Web.md](install/02-Gemini-Web.md) atau lihat panduan ChatGPT di [install/00-Langkah-Instalasi.md](install/00-Langkah-Instalasi.md).
* Bagi pengguna **Agen Coding (Antigravity, Claude Code, atau Codex)**, jalankan satu perintah berikut di terminal Anda.

```bash
npx skills add zulfahmi-ardiansah/pub-gada-wisesa
```

Pilihan metode pemasangan lainnya, termasuk cara menyalin folder manual dan pengaturan tambahan untuk gambar diagram, tersedia di [install/00-Langkah-Instalasi.md](install/00-Langkah-Instalasi.md).

---

## 5. Contoh Perintah (*Prompt*)

Setelah terpasang, Anda dapat langsung meminta AI menyusun dokumen seperti contoh berikut.

> "Gunakan `gada-wisesa` untuk menyusun kajian perbandingan tiga opsi ruang kerja beserta perkiraan biayanya."

> "Gunakan `gada-wisesa` untuk membuat usulan program pelatihan karyawan baru bagi tim manajemen."

> "Gunakan `gada-doc-manual` untuk menyusun panduan pengguna dari *screenshot* di folder `material/`."

> "Gunakan `gada-viz-diagram` untuk membuat diagram alur persetujuan pengajuan."

---

## 6. Informasi Teknis

Pengguna teknis atau pengembang dapat menggunakan informasi berikut untuk menelusuri isi repositori, menguji skrip lokal, dan mengatasi galat terminal.

### 6.1 Struktur Repositori

```text
pub-gada-wisesa/
├── README.md
├── dist/
│   └── Gada-Wisesa.zip              (paket ZIP seluruh skill siap upload)
├── install/
│   ├── 00-Langkah-Instalasi.md      (panduan pemasangan lintas aplikasi)
│   ├── 01-Claude-Web-Desktop.md     (panduan bergambar Claude Web & Desktop)
│   ├── 02-Gemini-Web.md             (panduan bergambar Gemini Web)
│   └── image/                       (screenshot beranotasi SVG)
├── example/                         (2 pasang contoh dokumen sebelum & sesudah)
├── scripts/
│   └── build-dist.mjs               (skrip pembuat dist/Gada-Wisesa.zip)
└── skills/
    ├── gada-wisesa/                 (skill penulisan utama + 4 panduan di references/)
    ├── gada-viz-diagram/            (pembuatan & render diagram + scripts/render.js)
    ├── gada-viz-annotate/           (anotasi screenshot SVG + scripts/annotate.mjs)
    ├── gada-doc-knowledge/          (workflow dokumentasi pengetahuan produk)
    ├── gada-doc-manual/             (workflow panduan pengguna aplikasi)
    ├── gada-doc-test-script/        (workflow test script QA)
    └── gada-doc-test-report/        (workflow laporan hasil pengujian QA)
```

### 6.2 Pengujian Skrip Lokal

Apabila Anda memasang perangkat Node.js untuk `gada-viz-diagram` atau `gada-viz-annotate`, jalankan pengujian berikut untuk memastikan skrip berjalan normal.

```bash
node --test skills/gada-viz-diagram/scripts/render.test.js
node --test skills/gada-viz-annotate/scripts/annotate.test.mjs
```

### 6.3 Pemecahan Masalah Skrip Lokal

| Kendala | Penyebab | Solusi |
| :--- | :--- | :--- |
| `library ... not found` saat menjalankan `render.js` | Paket global belum terpasang di `npm root -g`, atau versi Node.js berpindah lewat `nvm`/`fnm`. | Jalankan ulang perintah pemasangan global di [install/00-Langkah-Instalasi.md](install/00-Langkah-Instalasi.md#5-tambahan-render-gambar-diagram) pada versi Node.js yang aktif. |
| Puppeteer gagal meluncurkan Chromium | Versi npm terbaru memblokir skrip pasca-instalasi sehingga Chromium bawaan tidak terunduh. | Sertakan opsi `--allow-scripts=puppeteer` saat menjalankan `npm install -g`. |
| `LINT` menolak label `quadrantChart` | Label kuadran melebihi 22 karakter atau memakai tanda kurung `()`, padahal Mermaid tidak memecah baris teks kuadran. | Ringkas label kuadran menjadi 2 hingga 3 kata tanpa tanda kurung `()`, lalu render ulang *preview* PNG. |
| `annotate.mjs` gagal menulis atau menolak PNG masukan | Folder keluaran belum dibuat, `output` sama dengan `source`, atau gambar bukan PNG 8-bit non-interlaced. | Buat folder keluaran lebih dulu, bedakan nama `output` dari `source`, dan simpan ulang gambar sebagai PNG 8-bit standar. |

---

## 7. Trivia Nama

Di balik sisi teknis dan kaidah penulisannya, nama **Gada Wisesa** dipetik dari dua kosakata serapan Jawa Kuna dan Sanskerta. **Gada** berarti senjata pemukul berbentuk tongkat kokoh yang melambangkan keteguhan dan ketegasan tanpa bertele-tele. Sementara itu, **Wisesa** (dari *viśeṣa*) bermakna keunggulan, keistimewaan, serta penguasaan penuh. Keduanya dipadukan untuk menggambarkan seperangkat panduan yang kokoh dan tegas dalam mengendalikan mutu tulisan.

---

## 8. Lisensi

Seluruh panduan penulisan, contoh dokumen, dan skrip di dalam repositori **Gada Wisesa** disediakan dengan lisensi terbuka sehingga bebas digunakan, disesuaikan, dan dibagikan kembali untuk kebutuhan pribadi maupun organisasi.

Adapun pustaka (*library*) pihak ketiga yang dipasang secara opsional untuk keperluan render diagram lokal (seperti `@mermaid-js/mermaid-cli`, `bpmn-to-image`, `puppeteer`, dan `use-to-case`) tetap tunduk pada ketentuan lisensi masing-masing pengembangnya. Pengguna bertanggung jawab mematuhi lisensi tiap pustaka tersebut apabila memakainya di lingkungan kerja masing-masing.
