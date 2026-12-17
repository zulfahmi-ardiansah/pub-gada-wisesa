# Gada Wisesa

![Skills](https://img.shields.io/badge/skills-6%20paket-0D4372?style=flat-square) ![Bahasa](https://img.shields.io/badge/bahasa-Indonesia%20(EYD)-205022?style=flat-square) ![Platform](https://img.shields.io/badge/platform-ChatGPT%20%E2%80%A2%20Claude%20%E2%80%A2%20Agen%20Coding-5E35B1?style=flat-square)

> **Menulis dokumen yang mengalir dan enak dibaca, termasuk oleh Anda sendiri.**

**Gada Wisesa** adalah kumpulan panduan penulisan (*skill*) untuk AI agar dokumen berbahasa Indonesia Anda rapi, lugas, dan mengalir. Anda dapat langsung memakainya di ChatGPT, Claude, maupun aplikasi agen coding tanpa perlu memahami istilah teknis pemrograman.

Tulisan mentah dari AI sering terasa kaku seperti robot, bertele-tele, dan penuh istilah asing yang membingungkan. Kualitasnya pun kerap tidak konsisten: kadang terlalu singkat hingga maksudnya kurang jelas, kadang terlalu panjang tetapi bagian pentingnya justru terlewat. Gada Wisesa mengatasi hal tersebut dengan melatih AI menjaga kelengkapan isi, menyesuaikan gaya bahasa menurut pembacanya, memilih kata yang wajar, serta memeriksa ulang drafnya sebelum diserahkan kepada Anda.

Langsung menuju [Panduan Pemasangan](install/00-Langkah-Instalasi.md) atau lihat [Contoh Hasil](#3-contoh-hasil).

---

## 1. Perbedaan Hasil Tulisan

### Cuplikan Sebelum dan Sesudah

Perbedaan gaya bahasa dan kejelasan isi paling cepat terlihat saat AI diminta menulis topik yang sama, misalnya kajian perbandingan REST API dan *microservice*, tanpa dan dengan Gada Wisesa. Berikut dua cuplikan nyata dari hasil pengujian tersebut.

| Sebelum | Sesudah | Perbedaan |
| :--- | :--- | :--- |
| *"Dalam praktik rekayasa perangkat lunak, REST API dan Microservices sering kali diperbandingkan seolah-olah keduanya merupakan dua alternatif arsitektur yang saling meniadakan (mutually exclusive). Kajian ini meluruskan miskonsepsi tersebut sekaligus membedah perbedaan fundamental, irisan fungsi, kelebihan, kekurangan, serta konteks penerapan keduanya."* | *"REST API dan arsitektur microservice bukanlah dua teknologi yang saling menggantikan, melainkan dua konsep pada lapisan sistem yang berbeda. REST API bekerja sebagai standar antarmuka komunikasi untuk pertukaran data antarkomponen, sedangkan microservice merupakan pola arsitektur yang memecah aplikasi menjadi sekumpulan layanan kecil yang berdiri sendiri."* | Tidak bertele-tele membuka dengan kalimat *"Kajian ini meluruskan..."* atau menyelipkan istilah asing yang tidak perlu (*mutually exclusive*). Pembaca langsung mendapat inti jawabannya sejak kalimat pertama. |
| *"Microservices adalah pendekatan arsitektur perangkat lunak di mana sebuah sistem besar dibangun sebagai sekumpulan layanan kecil yang longgar keterikatannya (loosely coupled), kohesif tinggi, dan terorganisasi di sekitar kapabilitas bisnis (business capabilities)."* | *"Arsitektur microservice menjawab tantangan tersebut dengan memecah aplikasi menjadi layanan-layanan kecil yang masing-masing bertanggung jawab penuh atas satu domain bisnis, misalnya pesanan, pembayaran, atau pengiriman."* | Kalimatnya lebih ringan dan langsung memberi contoh nyata (pesanan, pembayaran, pengiriman), bukan terasa seperti terjemahan kaku yang penuh istilah asing di dalam tanda kurung. |

Bandingkan versi lengkapnya secara langsung pada [laporan tanpa Gada Wisesa](example/04-komparasi-rest-api-dan-microservice/01-laporan-tanpa-gada.md) dan [laporan dengan Gada Wisesa](example/04-komparasi-rest-api-dan-microservice/02-laporan-dengan-gada.md).

### Lima Hal yang Dijaga

Secara keseluruhan, dokumen yang disusun memakai Gada Wisesa menjaga lima hal utama berikut.

* Alur kalimat dibuat mengalir dengan membatasi setiap kalimat pada satu hingga dua ide yang saling menyambung. Hasilnya tidak terasa seperti kalimat panjang berbelit maupun deretan kalimat pendek yang terputus.
* Bahasa yang dipakai terasa wajar dan baku sesuai EYD, bebas dari pola kaku khas AI seperti kalimat pembuka bertele-tele, daftar definisi bertitik dua yang berulang, maupun terjemahan istilah yang janggal.
* Struktur tulisan mudah dipindai berkat judul bagian yang singkat, kesimpulan yang langsung muncul di awal pembahasan, serta data pembanding yang diringkas dalam tabel.
* Gaya penyampaian dan pilihan istilah otomatis menyesuaikan siapa target pembacanya, mulai dari pembaca umum, praktisi, pimpinan, hingga tim teknis.
* Setiap draf dibaca ulang oleh AI dari sudut pandang pembaca sebelum dinyatakan selesai, termasuk memeriksa kerapian diagram agar tidak ada teks yang bertumpuk.

---

## 2. Daftar Skill

Untuk kebutuhan menulis sehari-hari seperti kajian, proposal, artikel, laporan, atau panduan kerja, Anda cukup memakai satu skill utama yaitu **`gada-wisesa`**. Lima skill lainnya bersifat tambahan dan hanya perlu dipakai jika Anda membutuhkan bantuan gambar atau dokumentasi perangkat lunak.

| Kelompok | Nama Skill | Kegunaan |
| :--- | :--- | :--- |
| **Utama** | **`gada-wisesa`** | Menulis dan menyunting dokumen formal Bahasa Indonesia (kajian, proposal, artikel pengetahuan, dan panduan kerja). |
| **Visual (Opsional)** | **`gada-viz-diagram`** | Menggambar diagram alur, proses bisnis, dan diagram sistem agar rapi serta mudah dibaca. |
| **Visual (Opsional)** | **`gada-viz-annotate`** | Menambahkan kotak sorotan dan nomor panduan pada gambar *screenshot* secara otomatis. |
| **Dokumentasi Produk (Opsional)** | **`gada-doc-knowledge`** | Menyusun dokumentasi pengenalan dan cara kerja sebuah aplikasi secara terstruktur. |
| **Dokumentasi Produk (Opsional)** | **`gada-doc-manual`** | Menyusun panduan pengguna aplikasi langkah demi langkah lengkap dengan *screenshot*. |
| **Dokumentasi Produk (Opsional)** | **`gada-doc-test`** | Menyusun skenario pengujian aplikasi (*test script*) untuk tim penjaminan mutu (QA). |

---

## 3. Contoh Hasil

Empat contoh dokumen lintas bidang berikut dibuat memakai Gada Wisesa, termasuk satu pasangan komparasi langsung sebelum dan sesudah pemakaian skill. Anda dapat membukanya untuk melihat gaya bahasa, struktur heading, tabel, serta tampilan diagramnya.

| No | *File* Contoh | Jenis Dokumen | Gambaran Isi |
| :---: | :--- | :--- | :--- |
| 1 | [01-kajian-skema-kerja-hibrida.md](example/01-kajian-skema-kerja-hibrida.md) | Kajian dan Keputusan | Perbandingan tiga opsi kerja hibrida beserta perkiraan biaya kantor, diagram alur keputusan, dan rencana uji coba 90 hari. |
| 2 | [02-usulan-program-magang-terstruktur.md](example/02-usulan-program-magang-terstruktur.md) | Usulan dan Kesepakatan | Usulan program magang industri lengkap dengan batasan ruang lingkup, rincian anggaran, dan keputusan yang diminta. |
| 3 | [03-wiki-manajemen-risiko-operasional.md](example/03-wiki-manajemen-risiko-operasional.md) | Artikel Pengetahuan | Penjelasan kerangka manajemen risiko operasional, siklus empat tahap, matriks pemetaan risiko 2x2, dan pilihan penanganannya. |
| 4 | [04-komparasi-rest-api-dan-microservice/](example/04-komparasi-rest-api-dan-microservice/) | Komparasi Sebelum dan Sesudah | Perbandingan dua kajian pada topik yang sama: [tanpa Gada Wisesa](example/04-komparasi-rest-api-dan-microservice/01-laporan-tanpa-gada.md) dan [dengan Gada Wisesa](example/04-komparasi-rest-api-dan-microservice/02-laporan-dengan-gada.md). |

---

## 4. Cara Mulai Menggunakan

Anda tidak memerlukan perangkat tambahan apa pun untuk mulai menulis dengan Gada Wisesa.

* Bagi pengguna **Claude Desktop atau Claude.ai**, cukup unduh [dist/Gada-Wisesa.zip](dist/Gada-Wisesa.zip) lalu *upload* lewat menu **Plugins**. Ikuti panduan bergambar di [install/01-Claude-Desktop.md](install/01-Claude-Desktop.md) atau lihat panduan ChatGPT di [install/00-Langkah-Instalasi.md](install/00-Langkah-Instalasi.md).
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
│   ├── 01-Claude-Desktop.md         (panduan bergambar Claude Desktop & Web)
│   └── image/                       (screenshot beranotasi SVG)
├── example/                         (4 contoh dokumen hasil)
├── scripts/
│   └── build-dist.mjs               (skrip pembuat dist/Gada-Wisesa.zip)
└── skills/
    ├── gada-wisesa/                 (skill penulisan utama + 4 panduan di references/)
    ├── gada-viz-diagram/            (pembuatan & render diagram + scripts/render.js)
    ├── gada-viz-annotate/           (anotasi screenshot SVG + scripts/annotate.mjs)
    ├── gada-doc-knowledge/          (workflow dokumentasi pengetahuan produk)
    ├── gada-doc-manual/             (workflow panduan pengguna aplikasi)
    └── gada-doc-test/               (workflow test script QA)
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
| `library ... not found` saat menjalankan `render.js` | Paket global belum terpasang di `npm root -g`, atau versi Node.js berpindah lewat `nvm`/`fnm`. | Jalankan ulang perintah pemasangan global di [install/00-Langkah-Instalasi.md](install/00-Langkah-Instalasi.md#4-tambahan-render-gambar-diagram) pada versi Node.js yang aktif. |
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
