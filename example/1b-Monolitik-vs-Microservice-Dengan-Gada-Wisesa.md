# Perbandingan Arsitektur Monolitik dan *Microservice*

> **Catatan Contoh:** Dokumen ini disusun **dengan** Gada Wisesa pada topik yang sama. Bandingkan dengan [versi tanpa Gada Wisesa](1a-Monolitik-vs-Microservice-Tanpa-Gada-Wisesa.md) atau kembali ke [README utama](../README.md#3-contoh-hasil).

## Ringkasan Eksekutif

* Bagi sebagian besar produk baru dan tim berukuran kecil hingga menengah, **arsitektur monolitik yang tertata secara modular** merupakan titik awal paling aman. Satu basis kode dan satu proses rilis menekan biaya infrastruktur, mempercepat pengembangan awal, serta menyederhanakan konsistensi data karena seluruh komponen berbagi satu basis data.
* Keunggulan tersebut mulai menyusut ketika aplikasi dan organisasi tumbuh. Banyak tim yang bekerja pada satu basis kode saling menunggu jadwal rilis, satu kesalahan dapat menjatuhkan seluruh sistem, dan bagian yang sibuk tidak bisa diskalakan tanpa ikut menskalakan bagian lain. Pada titik inilah ***microservice*** memberi nilai nyata melalui rilis independen, skala per layanan, dan isolasi kegagalan.
* Nilai itu tidak gratis. *Microservice* memindahkan kompleksitas dari dalam kode ke jaringan dan operasional, sehingga menuntut kemampuan *monitoring*, *tracing* terdistribusi, otomasi rilis, serta penanganan konsistensi data lintas layanan. Organisasi yang belum memiliki kematangan DevOps cenderung menanggung biayanya tanpa menikmati manfaatnya.
* Atas dasar pertimbangan itu, keputusan arsitektur sebaiknya digerakkan oleh tekanan nyata (skala tim, kebutuhan skala beban yang timpang, atau frekuensi rilis), bukan oleh tren. Jalur yang disarankan adalah memulai dengan *modular monolith*, lalu memisahkan layanan secara bertahap dengan pola **Strangler Fig** ketika batas domain dan kebutuhan bisnisnya sudah terbukti.

## Konteks dan Ruang Lingkup

Pilihan antara monolitik dan *microservice* termasuk keputusan arsitektur yang paling sering diperdebatkan dalam pengembangan perangkat lunak modern. Perdebatan ini kerap kabur karena kedua istilah dipakai secara longgar, sehingga bagian berikut menetapkan definisi kerja, kriteria pembanding, dan batas bahasan terlebih dahulu.

### Kriteria Pembanding

Kedua arsitektur dinilai pada kriteria yang sama, yaitu struktur, deployment dan rilis, skalabilitas, pengelolaan data, komunikasi antarkomponen, ketahanan, kompleksitas operasional, dampak organisasi, serta biaya. Penilaian bersifat kualitatif dan bersandar pada praktik industri yang lazim, bukan pada hasil uji beban tertentu.

### Batas Bahasan

Kajian ini tidak membahas tutorial kode, perbandingan produk atau vendor, detail konfigurasi *container*, orkestrasi, maupun CI/CD, serta benchmark performa. Arsitektur lain seperti *serverless*, *Service-Oriented Architecture* (SOA) klasik, dan arsitektur *event-driven* murni hanya disebut sebagai pembanding. Aspek keamanan dibahas sebatas prinsip umum, misalnya autentikasi antarlayanan.

## Definisi dan Karakteristik Dasar

Perbedaan mendasar kedua arsitektur terletak pada satuan yang dibangun, dirilis, dan dijalankan: monolitik memperlakukan seluruh aplikasi sebagai satu satuan, sedangkan *microservice* memecahnya menjadi banyak satuan yang berdiri sendiri.

### Arsitektur Monolitik

Aplikasi monolitik dibangun sebagai **satu basis kode** yang dikemas dan dijalankan sebagai satu unit deployment. Seluruh fungsi bisnis, misalnya pengelolaan pengguna, pemesanan, dan pembayaran, berada dalam satu proses dan umumnya berbagi satu basis data. Antarmodul saling memanggil melalui pemanggilan fungsi biasa di dalam memori.

Monolitik tidak identik dengan kode yang berantakan. Sebuah monolit dapat tersusun rapi dengan pemisahan lapisan dan modul yang jelas. Istilah *big ball of mud* justru merujuk pada monolit yang kehilangan batas internalnya sehingga setiap perubahan merambat ke banyak tempat.

### Arsitektur *Microservice*

*Microservice* menyusun aplikasi sebagai kumpulan **layanan kecil yang dapat dirilis secara mandiri**. Setiap layanan memegang satu kapabilitas bisnis, berjalan sebagai proses tersendiri, memiliki data sendiri, dan berkomunikasi dengan layanan lain melalui jaringan. Batas layanan idealnya mengikuti batas domain bisnis (*bounded context* dalam *Domain-Driven Design*), bukan sekadar lapisan teknis.

Kata "kecil" sering disalahpahami sebagai ukuran baris kode. Ukuran yang lebih tepat adalah cakupan tanggung jawab: satu layanan cukup kecil bila dapat dipahami, diubah, dan dirilis oleh satu tim tanpa koordinasi berat dengan tim lain.

## Perbandingan Struktur

Perbedaan struktur ini menentukan hampir seluruh konsekuensi pada bagian-bagian berikutnya. Monolitik mengumpulkan kerumitan di dalam satu basis kode, sementara *microservice* menyebarkannya ke batas antarlayanan.

| Aspek Struktur | Monolitik | *Microservice* |
| :--- | :--- | :--- |
| Basis kode | Satu repositori atau satu artefak bangun | Banyak basis kode atau modul terpisah per layanan |
| Unit deployment | Satu unit untuk seluruh aplikasi | Satu unit per layanan |
| Batas modul | Dijaga oleh disiplin kode dan konvensi | Dipaksa oleh batas proses dan jaringan |
| Ketergantungan teknologi | Satu bahasa dan *framework* utama | Tiap layanan dapat memilih teknologi berbeda |
| Navigasi kode | Mudah ditelusuri dalam satu proyek | Alur bisnis tersebar di banyak layanan |

Kebebasan teknologi per layanan terdengar menarik, tetapi dalam praktik banyak organisasi membatasinya. Terlalu banyak variasi bahasa dan *framework* menyulitkan perpindahan anggota tim dan menambah beban pemeliharaan.

## Deployment dan Rilis

Kemampuan merilis satu bagian sistem tanpa menyentuh bagian lain merupakan manfaat *microservice* yang paling sering dikejar. Manfaat ini muncul karena setiap layanan memiliki siklus rilis sendiri.

### Frekuensi Rilis

Pada monolit, setiap perubahan sekecil apa pun menuntut pembangunan dan rilis ulang seluruh aplikasi. Kondisi ini mendorong tim mengumpulkan banyak perubahan ke dalam satu rilis besar dengan jadwal yang dikoordinasikan. Sebaliknya, *microservice* memungkinkan tim merilis layanannya kapan pun selama kontrak API dengan layanan lain tetap terjaga, sehingga frekuensi rilis dapat jauh lebih tinggi.

### Risiko dan *Rollback*

Risiko rilis berbanding lurus dengan cakupan perubahan. Rilis monolit yang menggabungkan banyak fitur memiliki permukaan risiko luas, dan *rollback* berarti menarik seluruh perubahan sekaligus, termasuk fitur yang sebenarnya aman. Pada *microservice*, *rollback* cukup dilakukan pada layanan bermasalah.

Di sisi lain, *microservice* memunculkan risiko jenis baru, yakni ketidakcocokan versi antarlayanan. Perubahan kontrak API yang tidak kompatibel ke belakang dapat merusak layanan pemanggil, sehingga dibutuhkan disiplin pengelolaan versi dan pengujian kontrak (*contract testing*).

## Skalabilitas

Kedua arsitektur sama-sama dapat diskalakan, tetapi dengan satuan yang berbeda. Monolit diskalakan secara utuh, sedangkan *microservice* diskalakan per layanan sesuai beban masing-masing.

### Skala Seluruh Aplikasi

Monolit lazim diskalakan dengan menjalankan beberapa salinan aplikasi di belakang penyeimbang beban (*load balancer*). Cara ini sederhana dan efektif untuk banyak kasus. Kelemahannya muncul saat beban timpang: jika hanya fitur pencarian yang sibuk, seluruh aplikasi tetap harus digandakan beserta modul lain yang sebenarnya tidak memerlukan tambahan kapasitas.

### Skala per Layanan

*Microservice* memungkinkan penambahan kapasitas hanya pada layanan yang membutuhkan. Layanan dengan kebutuhan sumber daya khusus, misalnya pemrosesan gambar yang berat di prosesor, juga dapat ditempatkan pada jenis mesin yang sesuai. Keuntungan ini paling terasa pada sistem dengan pola beban yang sangat bervariasi antarfitur. Untuk aplikasi dengan beban merata, selisih manfaatnya relatif kecil.

## Pengelolaan Data

Pengelolaan data sering menjadi aspek tersulit dalam *microservice*. Pemisahan basis data membawa kemandirian, tetapi sekaligus menghapus jaminan konsistensi yang selama ini diberikan oleh satu basis data bersama.

### Satu Basis Data Bersama

Monolit umumnya memakai satu basis data relasional. Seluruh modul dapat menggabungkan data lintas tabel dengan satu kueri, dan satu transaksi dapat mencakup beberapa operasi sekaligus dengan jaminan ACID (*atomicity, consistency, isolation, durability*). Konsistensi data menjadi kuat dan mudah dipahami. Kelemahannya, skema bersama menciptakan keterikatan erat: perubahan satu tabel dapat berdampak pada banyak modul.

### Basis Data per Layanan

Prinsip *database per service* menempatkan data setiap layanan di bawah kendali layanan itu sendiri. Layanan lain hanya boleh mengakses data tersebut melalui API, bukan langsung ke tabelnya. Pola ini menjaga kemandirian rilis, tetapi membawa tiga konsekuensi berikut.

* **Transaksi lintas layanan** tidak lagi dapat mengandalkan satu transaksi basis data. Proses bisnis yang menyentuh beberapa layanan biasanya ditangani dengan pola Saga, yaitu rangkaian transaksi lokal yang masing-masing memiliki langkah kompensasi bila langkah berikutnya gagal.
* Akibat pendekatan tersebut, sistem bergerak menuju **konsistensi akhir (*eventual consistency*)**. Data di berbagai layanan dapat berbeda sesaat sebelum akhirnya selaras, dan desain bisnis maupun antarmuka perlu menoleransi jeda ini.
* Kebutuhan laporan yang menggabungkan data lintas domain juga menjadi lebih rumit. **Penggabungan data lintas layanan** memerlukan komposisi API, replikasi data baca, atau penyimpanan khusus pelaporan.

## Komunikasi Antarkomponen

Cara komponen saling berbicara berubah drastis ketika batas proses berubah menjadi batas jaringan. Pemanggilan fungsi di dalam memori hampir selalu berhasil dan berlangsung sangat cepat, sedangkan pemanggilan lewat jaringan dapat lambat, gagal sebagian, atau tidak mendapat jawaban sama sekali.

Pada monolit, modul saling memanggil langsung sebagai fungsi atau metode. Tidak ada serialisasi data, tidak ada latensi jaringan, dan kesalahan muncul sebagai *exception* biasa yang mudah ditelusuri. *Microservice* sebaliknya memerlukan mekanisme komunikasi eksplisit yang umumnya terbagi menjadi tiga pilihan berikut.

| Mekanisme | Sifat Komunikasi | Kecocokan Penggunaan | Catatan Utama |
| :--- | :--- | :--- | :--- |
| **REST/HTTP** | Sinkron, berbasis permintaan dan jawaban | API publik dan integrasi umum | Mudah dipahami dan luas dukungannya, tetapi relatif boros format data |
| **gRPC** | Sinkron, kontrak ketat berbasis skema | Komunikasi internal antarlayanan yang padat | Efisien dan bertipe kuat, tetapi kurang ramah untuk klien peramban |
| ***Message broker*** | Asinkron melalui antrean atau topik | Proses latar, penyebaran *event*, beban yang fluktuatif | Memisahkan pengirim dan penerima secara waktu, tetapi menambah komponen infrastruktur |

Komunikasi sinkron yang berantai panjang perlu diwaspadai. Jika satu permintaan pengguna memicu pemanggilan berurutan ke lima layanan, latensi bertambah dan peluang gagal berlipat. Kondisi tersebut membuat komunikasi asinkron lewat *message broker* sering dipilih untuk proses yang tidak menuntut jawaban seketika.

Semua jalur komunikasi ini juga membuka permukaan keamanan baru. Pada tingkat umum, layanan perlu saling memverifikasi identitas, misalnya dengan token bertanda tangan atau *mutual TLS*, alih-alih mempercayai seluruh lalu lintas di jaringan internal.

## Ketahanan Sistem

Ketahanan menggambarkan seberapa jauh kegagalan satu komponen merambat ke seluruh sistem. Kedua arsitektur memiliki profil kegagalan yang berbeda, dan tidak ada yang otomatis lebih tahan.

### Profil Kegagalan Monolit

Karena seluruh fungsi berjalan dalam satu proses, kebocoran memori atau perulangan tanpa akhir di satu modul dapat menjatuhkan seluruh aplikasi. Fitur kritis seperti pembayaran ikut berhenti meskipun penyebabnya fitur sekunder. Di sisi lain, monolit memiliki lebih sedikit titik kegagalan jaringan sehingga perilakunya lebih dapat diprediksi.

### Profil Kegagalan *Microservice*

*Microservice* menawarkan **isolasi kegagalan**: jika layanan rekomendasi produk mati, layanan pemesanan dapat tetap berjalan. Manfaat ini hanya terwujud bila layanan dirancang untuk menoleransi kegagalan layanan lain melalui *timeout*, percobaan ulang yang terbatas, *circuit breaker*, dan perilaku *fallback*. Tanpa pola-pola tersebut, kegagalan justru merambat berantai (*cascading failure*) dan sistem menjadi lebih rapuh daripada monolit.

## Kompleksitas Operasional

Kompleksitas operasional merupakan biaya terbesar *microservice* yang sering diremehkan. Mengelola satu aplikasi berbeda jauh dengan mengelola puluhan layanan yang masing-masing memiliki siklus hidup sendiri.

### *Monitoring* dan *Logging*

Monolit cukup dipantau sebagai satu aplikasi dengan satu sumber *log*. Pada *microservice*, metrik dan *log* tersebar di banyak layanan dan banyak instans. Organisasi membutuhkan agregasi *log* terpusat, format *log* yang seragam, serta dasbor kesehatan per layanan.

### *Tracing* Terdistribusi

Menelusuri satu permintaan pengguna yang melewati banyak layanan mustahil dilakukan hanya dengan membaca *log* masing-masing layanan. *Tracing* terdistribusi menyisipkan pengenal korelasi pada setiap permintaan sehingga perjalanan lengkapnya dapat direkonstruksi. Pada monolit, kebutuhan ini praktis tidak ada karena *stack trace* biasa sudah menunjukkan alurnya.

### Kebutuhan DevOps

*Microservice* mengandaikan otomasi penuh pada pembangunan, pengujian, dan rilis setiap layanan, termasuk pengelolaan konfigurasi dan penemuan layanan (*service discovery*). Tanpa kematangan DevOps ini, banyaknya layanan justru melipatgandakan pekerjaan manual. Monolit tetap memerlukan praktik DevOps yang baik, tetapi skalanya jauh lebih kecil.

## Dampak ke Tim dan Organisasi

Pilihan arsitektur tidak dapat dipisahkan dari struktur organisasi yang membangunnya. Hubungan ini dirumuskan oleh Melvin Conway pada 1968 dan dikenal sebagai **Conway's Law**: sistem yang dirancang sebuah organisasi cenderung meniru struktur komunikasi organisasi tersebut.

### Pembagian Tim

Monolit cocok dengan satu tim atau beberapa tim yang berkomunikasi erat. Ketika jumlah pengembang bertambah, koordinasi pada satu basis kode makin mahal: konflik penggabungan kode meningkat, antrean rilis memanjang, dan kepemilikan modul menjadi kabur. *Microservice* memungkinkan pembagian tim per kapabilitas bisnis yang masing-masing bergerak dengan ritme sendiri.

### Kepemilikan Layanan

Model *microservice* yang sehat menuntut **kepemilikan layanan menyeluruh**, yakni satu tim bertanggung jawab atas layanannya mulai dari pengembangan hingga operasional di produksi. Prinsip ini sering diringkas sebagai *"you build it, you run it"*. Tanpa kepemilikan yang jelas, layanan yatim tanpa pemilik menjadi sumber masalah jangka panjang.

### Penerapan Conway's Law

Organisasi dapat memanfaatkan hukum ini secara sadar melalui pendekatan yang dikenal sebagai *Inverse Conway Maneuver*, yaitu menyusun struktur tim terlebih dahulu agar sesuai dengan arsitektur yang diinginkan. Sebaliknya, memaksakan *microservice* pada organisasi yang masih bekerja sebagai satu tim besar biasanya menghasilkan **monolit terdistribusi**: layanan terpisah secara fisik tetapi tetap harus dirilis bersamaan karena saling bergantung erat.

## Biaya

Perbandingan biaya bergantung pada tahap pertumbuhan. Pada tahap awal, monolit hampir selalu lebih murah; pada skala organisasi yang besar, *microservice* dapat lebih efisien karena mengurangi biaya koordinasi. Angka pasti sangat bergantung pada konteks tiap organisasi sehingga uraian berikut bersifat kualitatif.

| Komponen Biaya | Monolitik | *Microservice* |
| :--- | :--- | :--- |
| Infrastruktur | Rendah pada awalnya; skala utuh dapat boros saat beban timpang | Lebih tinggi karena banyak proses, jaringan, dan perangkat observabilitas; efisien saat skala per layanan dimanfaatkan |
| Sumber Daya Manusia (SDM) | Cukup dengan keterampilan pengembangan aplikasi umum | Membutuhkan keahlian sistem terdistribusi, DevOps, dan *platform engineering* |
| Waktu pengembangan awal | Cepat karena tanpa beban infrastruktur antarlayanan | Lebih lambat karena fondasi komunikasi, observabilitas, dan otomasi harus dibangun dulu |
| Waktu pengembangan lanjutan | Melambat saat basis kode dan tim membesar | Relatif stabil per tim bila batas layanan tepat |

Biaya tersembunyi *microservice* terutama terletak pada fondasi platform yang harus ada sebelum layanan pertama memberi manfaat. Biaya tersembunyi monolit muncul belakangan, berupa melambatnya laju pengembangan ketika keterikatan antarmodul makin kusut.

## Opsi Tengah: *Modular Monolith*

Dikotomi monolitik dan *microservice* sebenarnya menyisakan ruang tengah yang sering menjadi pilihan paling rasional. ***Modular monolith*** tetap dirilis sebagai satu unit, tetapi tersusun dari modul-modul dengan batas domain yang tegas, antarmuka publik yang eksplisit, dan larangan mengakses bagian dalam modul lain.

### Kelebihan

* *Modular monolith* mempertahankan **kesederhanaan operasional** monolit: satu deployment, satu proses, dan pemanggilan fungsi internal yang cepat.
* Batas modul yang jelas memberi **kemandirian pengembangan** antartim pada tingkat kode tanpa biaya jaringan.
* Modul dengan batas yang sudah matang menjadi **kandidat ekstraksi** yang mudah ketika suatu saat perlu dipisahkan menjadi layanan.

### Kekurangan

* Batas modul hanya dijaga oleh disiplin dan perangkat analisis kode, sehingga **rawan terkikis** bila pengawasan arsitektur lemah.
* Seluruh modul tetap **berbagi siklus rilis** dan proses runtime, sehingga isolasi kegagalan dan skala per bagian tetap terbatas.

## Matriks Perbandingan Menyeluruh

Rangkuman berikut menyandingkan seluruh kriteria yang telah dibahas, termasuk opsi tengah, agar pola keunggulan masing-masing terlihat dalam satu pandangan.

| Kriteria | Monolitik | *Modular Monolith* | *Microservice* |
| :--- | :--- | :--- | :--- |
| Struktur | Satu basis kode, batas internal longgar | Satu basis kode, batas modul tegas | Banyak layanan terpisah |
| Rilis dan *rollback* | Serentak, cakupan luas | Serentak, cakupan luas | Independen per layanan |
| Skalabilitas | Seluruh aplikasi | Seluruh aplikasi | Per layanan |
| Konsistensi data | Kuat melalui transaksi tunggal | Kuat, skema dapat dipisah per modul | Konsistensi akhir lintas layanan |
| Komunikasi | Pemanggilan fungsi internal | Pemanggilan fungsi lewat antarmuka modul | REST, gRPC, *message broker* |
| Isolasi kegagalan | Rendah | Rendah | Tinggi bila dirancang toleran |
| Kompleksitas operasional | Rendah | Rendah | Tinggi |
| Kecocokan organisasi | Satu tim kecil hingga menengah | Beberapa tim pada satu produk | Banyak tim mandiri |
| Biaya awal | Rendah | Rendah hingga sedang | Tinggi |

Sebagai pembanding sekilas, *serverless* mendorong pemecahan lebih jauh hingga tingkat fungsi dengan infrastruktur yang dikelola penyedia, SOA klasik menekankan integrasi antarsistem perusahaan melalui *enterprise service bus*, dan arsitektur *event-driven* murni berfokus pada pola komunikasi berbasis *event*. Ketiganya berada di luar cakupan perbandingan utama.

## Kriteria Pemilihan

Matriks di atas menunjukkan bahwa tidak ada arsitektur yang unggul mutlak. Keputusan yang tepat bergantung pada kondisi produk, tim, dan kesiapan operasional organisasi.

### Kapan Memilih Monolitik

Monolitik, terutama dalam bentuk *modular monolith*, lebih tepat pada kondisi berikut.

* Produk masih pada **tahap pencarian kecocokan pasar**, sehingga batas domain masih sering berubah dan kecepatan iterasi paling penting.
* Tim pengembang masih **berukuran kecil** dan dapat berkoordinasi langsung tanpa hambatan berarti.
* Pola beban relatif merata sehingga **skala utuh** sudah memadai.
* Organisasi belum memiliki **kematangan DevOps** untuk otomasi rilis dan observabilitas terdistribusi.
* Proses bisnis sangat bergantung pada **konsistensi transaksional kuat** lintas banyak entitas.

### Kapan Memilih *Microservice*

*Microservice* layak dipertimbangkan ketika beberapa tekanan berikut muncul bersamaan.

* Jumlah tim bertambah hingga **koordinasi rilis** pada satu basis kode menjadi hambatan utama.
* Bagian tertentu sistem memiliki **kebutuhan skala** atau sumber daya yang jauh berbeda dari bagian lain.
* Domain bisnis sudah stabil sehingga **batas layanan** dapat ditetapkan dengan yakin.
* Kegagalan fitur sekunder tidak boleh menghentikan **fitur kritis** seperti transaksi atau pembayaran.
* Organisasi siap berinvestasi pada **fondasi platform**, termasuk observabilitas, otomasi rilis, dan keterampilan sistem terdistribusi.

Satu tanda bahaya perlu diingat: jika alasan utama memilih *microservice* hanyalah karena dianggap modern, kemungkinan besar organisasi akan menanggung kompleksitasnya tanpa memperoleh manfaatnya.

## Strategi Migrasi

Bagi organisasi yang sudah memiliki monolit dan merasakan tekanan pertumbuhan, migrasi bertahap jauh lebih aman daripada penulisan ulang total. Penulisan ulang besar-besaran menghentikan pengembangan fitur dalam waktu lama dan berisiko gagal sebelum sempat memberikan nilai.

### Pola Strangler Fig

Pola **Strangler Fig**, yang dipopulerkan Martin Fowler, meminjam analogi pohon ara pencekik yang tumbuh mengelilingi pohon inangnya hingga akhirnya menggantikannya. Fungsi-fungsi monolit dipindahkan satu per satu ke layanan baru, sementara sistem lama tetap berjalan, dengan urutan berikut.

1. **Pasang lapisan perantara**, misalnya *API gateway* atau *proxy*, di depan monolit sehingga seluruh lalu lintas melewati satu titik yang dapat diarahkan ulang.
2. **Pilih kandidat ekstraksi pertama** yang batas domainnya jelas, keterikatannya rendah, dan manfaat pemisahannya nyata.
3. **Bangun layanan baru** untuk kapabilitas tersebut beserta datanya sendiri, lalu arahkan lalu lintas terkait secara bertahap ke layanan baru.
4. **Matikan kode lama** di monolit setelah layanan baru terbukti stabil, kemudian ulangi siklus untuk kapabilitas berikutnya.

### Prasyarat dan Risiko Migrasi

Tahapan tersebut hanya berjalan mulus bila sejumlah prasyarat terpenuhi. Pemisahan data merupakan bagian paling rumit karena tabel bersama harus dipecah dan alur sinkronisasi sementara perlu disiapkan selama masa transisi. Fondasi observabilitas dan otomasi rilis sebaiknya sudah tersedia sebelum layanan pertama dipisahkan. Selain itu, merapikan monolit menjadi *modular monolith* terlebih dahulu sering menjadi langkah persiapan paling efektif karena batas modul yang sudah tegas langsung menunjukkan kandidat layanan.

Migrasi juga tidak harus berakhir dengan seluruh sistem menjadi *microservice*. Banyak organisasi berhenti pada kondisi hibrida, yaitu inti monolit yang ramping ditambah beberapa layanan terpisah untuk bagian yang memang membutuhkannya.

## Rekomendasi

Seluruh perbandingan mengarah pada satu prinsip: arsitektur sebaiknya mengikuti kebutuhan nyata, bukan mendahuluinya. Rekomendasi praktisnya tersusun sebagai berikut.

1. **Mulai dengan *modular monolith*** untuk produk baru atau tim kecil, dengan batas domain yang dijaga ketat sejak awal.
2. **Ukur tekanan pertumbuhan secara berkala**, seperti waktu tunggu rilis, konflik antartim, dan ketimpangan beban, sebagai pemicu objektif peninjauan arsitektur.
3. **Bangun fondasi operasional lebih dulu**, mencakup observabilitas dan otomasi rilis, sebelum memisahkan layanan pertama.
4. **Ekstrak layanan secara bertahap** dengan pola Strangler Fig, dimulai dari kapabilitas dengan manfaat pemisahan paling jelas.
5. **Selaraskan struktur tim dengan batas layanan** sesuai Conway's Law agar setiap layanan memiliki pemilik yang bertanggung jawab penuh.
