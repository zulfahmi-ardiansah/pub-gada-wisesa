# Perbandingan REST API dan Arsitektur *Microservice*

> [!NOTE]
> Contoh ini dibuat **dengan** memakai skill `gada-wisesa`. Bandingkan langsung dengan hasil mentah tanpa skill pada topik yang sama di [01-laporan-tanpa-gada.md](01-laporan-tanpa-gada.md).

## Ringkasan Eksekutif

* **REST API** dan arsitektur ***microservice*** bukanlah dua teknologi yang saling menggantikan, melainkan dua konsep pada lapisan sistem yang berbeda. REST API bekerja sebagai standar antarmuka komunikasi untuk pertukaran data antarkomponen, sedangkan *microservice* merupakan pola arsitektur yang memecah aplikasi menjadi sekumpulan layanan kecil yang berdiri sendiri.
* Ketika tim teknologi menimbang keduanya, perbandingan nyata terjadi antara **monolitik berbasis REST API** melawan **arsitektur *microservice*** yang tetap memakai REST API sebagai jalur komunikasi utama. Untuk tim berukuran kecil hingga menengah atau produk tahap awal, monolitik modular berbasis REST API direkomendasikan karena lebih cepat dibangun, hemat infrastruktur, dan mudah dipelihara.
* Sebaliknya, penerapan arsitektur *microservice* terlalu dini membebani tim dengan kompleksitas jaringan, pemantauan lintas layanan, dan konsistensi data yang sulit ditangani tanpa otomasi memadai. Nilai ekonomis *microservice* baru muncul ketika banyak tim harus merilis fitur secara independen, menghadapi trafik timpang antarmodul, atau membutuhkan isolasi kegagalan ketat.
* Atas dasar pertimbangan itu, pengambil keputusan disarankan memulai pengembangan dari arsitektur monolitik modular dengan kontrak REST API yang tertata rapi. Pemecahan menuju *microservice* sebaiknya dilakukan bertahap pada modul yang benar-benar mengalami hambatan kapasitas atau kecepatan rilis, setelah batas domain bisnis dan fondasi otomasi pengujian selesai disiapkan.

---

## Konteks dan Kerangka Evaluasi

Pertumbuhan layanan digital menuntut organisasi membangun sistem yang mampu melayani berbagai saluran sekaligus, mulai dari aplikasi web, aplikasi *mobile*, hingga integrasi mitra eksternal. Kebutuhan tersebut mendorong adopsi luas terhadap antarmuka pemrograman yang terstandar serta arsitektur *backend* (sisi server aplikasi) yang mampu berkembang mengikuti skala bisnis.

### Posisi Konseptual dalam Sistem

Di dalam praktik pengembangan perangkat lunak, REST API dan *microservice* kerap dibandingkan seolah keduanya merupakan dua pilihan yang saling meniadakan. Kekeliruan ini muncul karena kedua istilah tersebut sama-sama populer dalam proyek modernisasi aplikasi web dan transformasi sistem lama. Padahal, keduanya menempati lapisan tanggung jawab yang berlainan di dalam sebuah arsitektur sistem.

REST (*Representational State Transfer*) diperkenalkan oleh Roy Fielding pada tahun 2000 melalui disertasi doktoralnya sebagai gaya arsitektur komunikasi. Saat diterapkan sebagai API (*Application Programming Interface*), REST mengatur cara dua komponen atau aplikasi bertukar data melalui protokol jaringan. Sementara itu, *microservice* adalah pola struktur aplikasi yang dipopulerkan oleh Martin Fowler dan James Lewis pada tahun 2014. Pola ini membagi satu sistem besar menjadi beberapa layanan otonom berbasis kapabilitas bisnis.

Karena berada pada lapisan yang berbeda, keduanya justru sering bekerja bersama. Aplikasi monolitik yang menyatukan seluruh fungsi bisnis dalam satu paket program lazim mengekspos REST API untuk aplikasi web maupun *mobile*. Di sisi lain, sistem berbasis *microservice* juga umum memakai REST API sebagai gerbang masuk klien. Untuk komunikasi internal antarlayanan, arsitektur tersebut dapat menggunakan REST API maupun gRPC (protokol komunikasi biner berbasis *Remote Procedure Call* berlatensi rendah).

```mermaid
---
config:
  layout: elk
---
flowchart TB
    subgraph MONO["Monolitik Berbasis REST API"]
        direction LR
        C1["Aplikasi Klien<br/>(Web / Mobile)"]
        M1["Aplikasi Monolitik<br/>(Semua Modul)"]
        DB1[("Basis Data<br/>Tunggal")]
        C1 -->|"REST API"| M1
        M1 --> DB1
    end

    subgraph MICRO["Arsitektur Microservice"]
        direction LR
        C2["Aplikasi Klien<br/>(Web / Mobile)"]
        GW["API Gateway"]
        S1["Layanan Pesanan"]
        S2["Layanan Pembayaran"]
        S3["Layanan Pengiriman"]
        D1[("Basis Data<br/>Pesanan")]
        D2[("Basis Data<br/>Pembayaran")]
        D3[("Basis Data<br/>Pengiriman")]
        C2 -->|"REST API"| GW
        GW -->|"REST / gRPC"| S1
        GW -->|"REST / gRPC"| S2
        GW -->|"REST / gRPC"| S3
        S1 --> D1
        S2 --> D2
        S3 --> D3
    end

    MONO ~~~ MICRO
```

Diagram di atas memperlihatkan bahwa REST API hadir pada kedua pola tersebut sebagai jembatan pertukaran data dari sisi klien. Perbedaan mendasarnya terletak pada cara komponen di belakang antarmuka itu diorganisasikan, disimpan datanya, dan dijalankan di server.

### Fokus Perbandingan dan Parameter

Agar analisis dapat langsung dimanfaatkan untuk pengambilan keputusan, perbandingan disusun dalam dua tahap berurutan. Tahap pertama membedah perbedaan konseptual antara REST API dan *microservice* beserta karakteristik inti masing-masing. Tahap kedua membandingkan dua skenario penerapan nyata yang paling sering ditimbang oleh tim rekayasa dan manajemen, yaitu **monolitik berbasis REST API** melawan **arsitektur *microservice***.

Seluruh perbandingan penerapan dievaluasi secara setara menggunakan lima parameter utama yang bersifat kualitatif berbasis karakteristik arsitektur perangkat lunak. Kelima parameter tersebut mencakup kompleksitas pengembangan awal, fleksibilitas *scaling* (penambahan kapasitas sistem), kemandirian rilis tim, ketahanan terhadap kegagalan, serta beban operasional dan infrastruktur. Pendekatan kualitatif ini dipilih karena besaran biaya dan kinerja riil sangat bergantung pada ukuran tim, volume trafik, serta tumpukan teknologi masing-masing organisasi.

---

## Bedah Konsep dan Karakteristik

Memahami cara kerja, keunggulan, dan batasan masing-masing konsep secara terpisah membantu mencegah pemilihan teknologi yang tidak selaras dengan akar masalah sistem. Pembahasan dimulai dari lapisan komunikasi melalui REST API, lalu bergerak ke lapisan struktur aplikasi melalui *microservice*.

### REST API sebagai Gaya Komunikasi

REST API memungkinkan aplikasi klien dan server bertukar informasi secara terstruktur di atas protokol HTTP (*Hypertext Transfer Protocol*). Setiap entitas data diperlakukan sebagai sumber daya (*resource*) beralamat unik, misalnya `/v1/orders` untuk daftar pesanan. Pengelolaan sumber daya tersebut menggunakan kata kerja standar HTTP seperti `GET`, `POST`, `PUT`, serta `DELETE`. Untuk format pertukaran datanya, sebagian besar sistem memakai JSON (*JavaScript Object Notation*) yang ringan dan mudah dibaca.

Salah satu prinsip kunci REST adalah sifat *stateless* pada setiap pertukaran data. Artinya, setiap permintaan klien harus memuat seluruh informasi yang dibutuhkan agar server dapat memprosesnya tanpa menyimpan riwayat sesi di memori. Prinsip ini menyederhanakan pembagian beban antarserver sekaligus mendukung pemanfaatan mekanisme penyimpanan sementara (*caching*) bawaan HTTP.

#### Kelebihan

Sebagai standar komunikasi yang matang, REST API menawarkan empat keunggulan utama dalam pengembangan aplikasi.

* Standar protokol HTTP yang luas membuat REST API mudah dipahami oleh hampir semua pengembang dan didukung langsung oleh berbagai bahasa pemrograman tanpa perangkat khusus.
* Sifat *stateless* mempermudah penambahan kapasitas server secara horizontal karena permintaan dari klien dapat diarahkan ke server mana pun yang tersedia.
* Dukungan *caching* pada lapisan HTTP membantu mengurangi beban pemrosesan ulang untuk data yang sering dibaca tetapi jarang berubah.
* Pemisahan tegas antara kontrak antarmuka dan implementasi internal memungkinkan pengembangan aplikasi web, *mobile*, serta integrasi mitra berjalan paralel selama format data tetap terjaga.

#### Kekurangan

Di balik kemudahannya, REST API tetap memiliki tiga keterbatasan yang perlu diperhatikan saat beban sistem meningkat.

* Pengambilan data lintas beberapa sumber daya sering memicu pengiriman data berlebih (*over-fetching*) atau memaksa klien mengirim banyak permintaan beruntun (*under-fetching*), yang dapat memperlambat kinerja pada jaringan seluler lambat.
* Sifat komunikasi permintaan dan balasan (*request-response*) yang sinkron kurang ideal untuk aliran data waktu nyata (*real-time*) atau pemrosesan berantai berskala besar tanpa dukungan mekanisme tambahan.
* Perubahan struktur data pada *endpoint* (titik akses layanan) yang sudah dipakai banyak klien memerlukan pengelolaan versi yang disiplin agar tidak merusak integrasi yang sedang berjalan.

### *Microservice* sebagai Pola Arsitektur

Ketika aplikasi tumbuh menampung puluhan proses bisnis yang dikerjakan beberapa tim sekaligus, menyatukan seluruh kode ke dalam satu paket program mulai menimbulkan gesekan koordinasi. Arsitektur *microservice* menjawab tantangan tersebut dengan memecah aplikasi menjadi layanan-layanan kecil yang masing-masing bertanggung jawab penuh atas satu domain bisnis, misalnya pesanan, pembayaran, atau pengiriman.

Setiap layanan berjalan pada proses tersendiri, mengelola basis data pribadinya, dan dapat dibangun dengan bahasa pemrograman yang paling sesuai bagi tugasnya. Untuk berinteraksi dengan dunia luar, layanan tersebut biasanya dibungkus di belakang *API gateway* (gerbang antarmuka terpusat) yang mengekspos REST API ke klien. Sementara itu, komunikasi internal antarlayanan dapat memakai REST API untuk panggilan langsung atau gRPC untuk latensi rendah. Jika proses tidak perlu menunggu balasan seketika, tim dapat menambahkan *message broker* (antrean pesan asinkron) guna memisahkan ketergantungan waktu antarlayanan.

Keunggulan serta beban operasional dari pola pemecahan tersebut dibedah secara berimbang bersama pola monolitik pada bagian Evaluasi Penerapan Arsitektur.

### Perbandingan Konseptual

Tabel berikut merangkum batas peran antara REST API dan *microservice* agar posisinya dalam arsitektur perangkat lunak terlihat sejajar tanpa tumpang tindih.

| Dimensi Konseptual | REST API | Arsitektur *Microservice* |
| :--- | :--- | :--- |
| Lapisan dalam sistem | Lapisan antarmuka dan protokol komunikasi | Lapisan struktur arsitektur aplikasi secara menyeluruh |
| Tujuan utama | Menyeragamkan pertukaran data antara klien dan penyedia layanan | Memecah sistem kompleks menjadi layanan mandiri yang mudah di-*scaling* per domain |
| Unit inti | Sumber daya (*resource*) dan *endpoint* HTTP | Layanan otonom dengan proses dan basis data terpisah |
| Hubungan satu sama lain | Dapat digunakan pada aplikasi monolitik maupun *microservice* | Sering memanfaatkan REST API sebagai gerbang luar maupun jalur komunikasi internal |
| Alternatif yang sejajar | GraphQL, gRPC, SOAP (*Simple Object Access Protocol*), dan WebSocket | Monolitik, monolitik modular, dan arsitektur berbasis peristiwa (*event-driven*) |

Perbandingan di atas menegaskan bahwa memilih REST API tidak menghalangi organisasi untuk menerapkan *microservice* di kemudian hari. Sebaliknya, keputusan arsitektur yang benar-benar menentukan biaya, kecepatan tim, dan risiko operasional berada pada pilihan struktur aplikasi di belakang antarmuka tersebut.

---

## Evaluasi Penerapan Arsitektur

Pada praktiknya, pengambil keputusan umumnya menimbang apakah sistem perlu dibangun sebagai aplikasi monolitik yang mengekspos REST API atau langsung dipecah menjadi arsitektur *microservice*. Kedua opsi berikut dibedah secara setara agar keunggulan dan biayanya tampak objektif sebelum menentukan arah desain.

### Monolitik Berbasis REST API

Pada pola ini, seluruh modul bisnis disatukan dalam satu repositori atau satu paket aplikasi yang berkomunikasi dengan satu basis data terpusat. Aplikasi tersebut tetap melayani kebutuhan web, *mobile*, dan pihak ketiga melalui lapisan REST API yang rapi. Apabila struktur kode internalnya dipisahkan per domain bisnis dengan aturan akses yang jelas, pola ini dikenal sebagai **monolitik modular**.

#### Kelebihan

Menyatukan seluruh modul dalam satu aplikasi memberikan empat keuntungan nyata pada fase awal hingga menengah.

* Kecepatan pengembangan awal sangat tinggi karena tim hanya mengelola satu basis kode, satu alur pengujian, dan satu proses rilis ke server.
* Pemanggilan fungsi antarmodul berlangsung langsung di dalam memori sehingga latensi internal sangat rendah dan pelacakan gangguan (*debugging*) jauh lebih mudah.
* Konsistensi transaksi data antarmodul dijamin langsung oleh basis data tunggal tanpa perlu mekanisme kompensasi transaksi terdistribusi.
* Kebutuhan infrastruktur dan pemantauan tetap ramping sehingga menekan biaya operasional pada tahap awal hingga menengah.

#### Kekurangan

Ketika skala tim dan trafik membesar, keterikatan dalam satu paket mulai memunculkan tiga hambatan berikut.

* *Scaling* kapasitas harus dilakukan dengan menggandakan seluruh paket aplikasi, meskipun lonjakan trafik sebenarnya hanya terjadi pada satu modul tertentu.
* Seiring bertambahnya jumlah pengembang pada basis kode yang sama, koordinasi rilis menjadi semakin padat dan perubahan kecil pada satu modul tetap menuntut pengujian menyeluruh.
* Gangguan fatal seperti kebocoran memori pada satu fitur berpotensi menurunkan seluruh layanan aplikasi sekaligus (*single point of failure*).

### Arsitektur *Microservice*

Pada pola ini, setiap domain bisnis berjalan sebagai layanan independen dengan siklus rilis dan basis datanya sendiri. Klien eksternal tetap berinteraksi melalui kontrak REST API yang disatukan oleh *API gateway*, sementara koordinasi data lintas domain ditangani lewat komunikasi jaringan sinkron maupun asinkron.

#### Kelebihan

Pemecahan layanan secara mandiri menghadirkan empat keunggulan strategis bagi organisasi berskala besar.

* Organisasi dengan banyak tim dapat bergerak paralel karena setiap tim memegang kepemilikan penuh atas kode, basis data, dan jadwal rilis layanannya sendiri tanpa saling menunggu.
* *Scaling* dilakukan secara presisi per layanan, misalnya menambah kapasitas khusus pada layanan pembayaran saat periode promo tanpa menggandakan layanan katalog atau pelaporan.
* Kestabilan sistem pada skala besar lebih terjaga karena batas proses yang terpisah memungkinkan fitur inti tetap melayani pengguna meski modul pendukung mengalami gangguan.
* Tim bebas memilih teknologi yang paling tepat per domain serta melakukan pembaruan bertahap pada satu layanan tanpa mengganggu keseluruhan sistem.

#### Kekurangan

Sebaliknya, kemandirian antarlayanan tersebut menuntut kesiapan teknis dan biaya operasional yang jauh lebih berat.

* Komunikasi antarmodul berpindah dari memori ke jaringan sehingga menambah latensi, membuka potensi kegagalan parsial, dan mempersulit konsistensi transaksi lintas basis data.
* Biaya awal serta beban operasional melonjak tajam karena tim perlu menyiapkan orkestrasi kontainer, *API gateway*, pengujian terpadu, dan pelacakan lintas layanan (*distributed tracing*).
* Batas pemecahan layanan yang keliru pada tahap awal justru melahirkan "monolitik terdistribusi", yaitu sistem yang menanggung seluruh kerumitan jaringan *microservice* tanpa memperoleh kemandirian rilis.
* Pada organisasi kecil, kecepatan pengembangan justru dapat menurun karena porsi waktu yang besar terserap untuk mengurus infrastruktur ketimbang membangun fitur bisnis.

### Matriks Perbandingan Lima Parameter

Matriks berikut menyandingkan kedua pola penerapan berdasarkan lima parameter evaluasi yang telah ditetapkan pada bagian kerangka kajian.

| Parameter Evaluasi | Monolitik Berbasis REST API | Arsitektur *Microservice* |
| :--- | :--- | :--- |
| Kompleksitas pengembangan awal | Rendah; seluruh modul berada dalam satu paket kode dan basis data | Tinggi; menuntut perancangan batas layanan, kontrak jaringan, dan data terdistribusi |
| Fleksibilitas *scaling* | Terbatas pada penggandaan seluruh aplikasi secara bersamaan | Tinggi; kapasitas tiap layanan dapat ditingkatkan secara independen sesuai beban |
| Kemandirian rilis tim | Terikat pada jadwal rilis bersama satu paket aplikasi | Tinggi; tiap tim dapat merilis layanan masing-masing secara otonom |
| Ketahanan terhadap kegagalan | Risiko gangguan meluas tinggi karena modul berbagi satu proses | Isolasi kegagalan lebih baik bila dilengkapi mekanisme perlindungan jaringan |
| Beban operasional dan infrastruktur | Ringan; cukup satu jalur rilis dan pemantauan terpusat | Berat; membutuhkan otomasi rilis per layanan, orkestrasi, dan pelacakan terdistribusi |

Hasil perbandingan pada lima parameter tersebut menunjukkan pola tarik-menarik (*trade-off*) yang jelas. Monolitik berbasis REST API unggul pada kesederhanaan, kecepatan awal, dan efisiensi biaya. Sebaliknya, *microservice* unggul pada otonomi skala besar dan ketahanan jangka panjang saat kompleksitas organisasi sudah melampaui kapasitas satu tim terpadu.

---

## Skenario Keputusan dan Risiko

Pemilihan arsitektur yang tepat tidak ditentukan oleh tren industri, melainkan oleh kesesuaian antara tuntutan bisnis dengan kesiapan organisasi saat ini. Memetakan kondisi nyata tim beserta risiko turunannya membantu menghindari biaya koreksi yang mahal di tengah jalan.

### Kriteria Pemilihan Berdasarkan Kesiapan

Tabel di bawah ini memetakan indikator kesiapan organisasi terhadap empat skenario arsitektur yang paling lazim dijumpai, termasuk **monolitik modular berbasis REST API** sebagai jembatan transisi yang aman.

| Kondisi Organisasi dan Sistem | Pendekatan yang Disarankan | Alasan Utama |
| :--- | :--- | :--- |
| Tim berukuran kecil yang bekerja dalam satu kelompok pengembang dan masih mencari kecocokan pasar | Monolitik berbasis REST API | Memprioritaskan kecepatan iterasi fitur dan menjaga biaya infrastruktur tetap minimal |
| Tim menengah dengan beberapa modul bisnis yang mulai tumbuh cepat | Monolitik modular berbasis REST API | Menjaga kesederhanaan operasional sambil menegakkan batas domain agar mudah dipecah kelak |
| Banyak tim lintas domain dengan kebutuhan rilis independen dan beban trafik timpang | Arsitektur *microservice* (dengan REST API di gerbang luar) | Menghilangkan antrean rilis bersama dan memfokuskan kapasitas server pada layanan paling sibuk |
| Sistem lama berisiko tinggi yang perlu dimodernisasi tanpa menghentikan operasional | Migrasi bertahap dari monolitik ke *microservice* | Memindahkan modul kritis satu per satu untuk menekan risiko kegagalan proyek |

Pemetaan tersebut memperlihatkan bahwa keputusan arsitektur bersifat evolusioner. Organisasi tidak harus memilih *microservice* sejak hari pertama untuk mendapatkan manfaat modernisasi antarmuka melalui REST API.

### Risiko Utama dan Mitigasi

Setiap pilihan membawa risiko teknis dan operasional yang perlu dikendalikan sejak tahap perencanaan. Risiko berikut berfokus pada area yang berada langsung dalam kendali tim rekayasa dan manajemen produk.

| Risiko Utama | Dampak terhadap Sistem | Langkah Mitigasi |
| :--- | :--- | :--- |
| Mengadopsi *microservice* terlalu dini tanpa kesiapan otomasi | Rilis melambat, gangguan jaringan sulit dilacak, dan biaya infrastruktur membengkak | Mulai dari monolitik modular dengan REST API hingga hambatan skala atau koordinasi tim terbukti nyata |
| Batas modul bisnis tidak jelas saat memecah layanan | Layanan saling bergantung ketat sehingga perubahan kecil tetap memaksa rilis serentak | Tetapkan pemetaan domain bisnis dan larang akses langsung antarbasis data sebelum melakukan pemisahan |
| Perubahan kontrak REST API tanpa pengendalian versi | Aplikasi klien atau integrasi mitra mengalami kegagalan mendadak saat pembaruan | Terapkan dokumentasi kontrak terbuka (seperti standar OpenAPI), aturan penomoran versi, dan pengujian kontrak otomatis |
| Kegagalan berantai antarlayanan pada *microservice* | Satu layanan yang lambat memicu kemacetan pada seluruh rantai permintaan | Pasang batas waktu tunggu (*timeout*), *circuit breaker* (pemutus otomatis panggilan ke layanan bermasalah), serta antrean pesan asinkron untuk proses tidak mendesak |

Pengendalian keempat risiko di atas memastikan keputusan arsitektur tetap selaras dengan kapasitas operasional tim, baik saat mempertahankan monolitik maupun saat bertransisi ke *microservice*.

---

## Rekomendasi dan Langkah Lanjutan

Berdasarkan perbandingan konseptual, evaluasi lima parameter penerapan, serta pemetaan risiko operasional, arah keputusan dapat dieksekusi melalui empat langkah berurutan berikut.

1. Mulai pengembangan sistem baru dengan arsitektur **monolitik modular berbasis REST API** agar tim dapat memvalidasi kebutuhan bisnis secara cepat tanpa menanggung beban infrastruktur terdistribusi di awal proyek.
2. Tegakkan batas modul bisnis dan standar kontrak REST API sejak tahap perancangan awal. Standar ini mencakup dokumentasi *endpoint*, penomoran versi, serta pemisahan logika antarmodul agar jalur migrasi di masa depan tetap terbuka.
3. Siapkan fondasi otomasi pengujian, proses rilis berkelanjutan, dan sistem pencatatan aktivitas terpusat terlebih dahulu sebelum menyetujui pembentukan layanan *microservice* pertama.
4. Lakukan pemecahan menuju *microservice* secara bertahap ketika hambatan *scaling* atau kemacetan rilis lintas tim sudah terukur nyata. Gunakan pola *strangler fig*, yakni memindahkan modul paling kritis satu per satu di balik *API gateway* tanpa menulis ulang seluruh aplikasi sekaligus.
