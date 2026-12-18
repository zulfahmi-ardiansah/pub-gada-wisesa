# Monolitik vs Microservice: Kajian Perbandingan Arsitektur

> **Catatan Contoh:** Dokumen ini adalah hasil tulisan AI **tanpa** Gada Wisesa. Bandingkan dengan [versi dengan Gada Wisesa](1b-Monolitik-vs-Microservice-Dengan-Gada-Wisesa.md) atau kembali ke [README utama](../README.md#3-contoh-hasil).

## 1. Pendahuluan

Pilihan antara arsitektur monolitik dan microservice adalah salah satu keputusan desain paling berdampak dalam pengembangan perangkat lunak. Keputusan ini tidak hanya menentukan cara kode disusun, tetapi juga cara tim bekerja, cara sistem dirilis, berapa biaya operasionalnya, dan seberapa tahan sistem terhadap gangguan.

Kajian ini membandingkan kedua arsitektur dari sisi struktur, deployment, skalabilitas, data, komunikasi, ketahanan, operasional, organisasi, dan biaya. Bagian akhir membahas kriteria pemilihan, strategi migrasi, serta modular monolith sebagai jalan tengah. Arsitektur lain seperti serverless, SOA klasik, dan event-driven murni hanya disinggung sebagai pembanding. Tutorial kode, perbandingan vendor, detail infrastruktur, dan benchmark berada di luar cakupan.

## 2. Definisi dan Karakteristik Dasar

**Arsitektur monolitik** menyatukan seluruh fungsi aplikasi (antarmuka, logika bisnis, dan akses data) dalam satu basis kode yang dibangun dan dideploy sebagai satu unit. Semua modul berjalan dalam satu proses dan biasanya berbagi satu database.

Karakteristik utamanya:
- Satu artefak build dan satu siklus rilis.
- Komunikasi antarmodul melalui pemanggilan fungsi di dalam proses yang sama.
- Satu database bersama dengan transaksi ACID lintas modul.
- Sederhana untuk dikembangkan, diuji, dan dijalankan pada tahap awal.

**Arsitektur microservice** memecah aplikasi menjadi sekumpulan layanan kecil yang masing-masing menangani satu kapabilitas bisnis, berjalan di prosesnya sendiri, dan dapat dideploy secara mandiri. Setiap layanan idealnya memiliki datanya sendiri dan berkomunikasi lewat jaringan.

Karakteristik utamanya:
- Layanan dibatasi oleh kapabilitas bisnis (misalnya pembayaran, katalog, pengiriman).
- Deployment independen per layanan.
- Data terdesentralisasi, satu layanan memiliki penyimpanannya sendiri.
- Komunikasi melalui API sinkron atau pesan asinkron.
- Dimiliki oleh tim kecil yang bertanggung jawab penuh dari pengembangan hingga operasional.

Sebagai pembanding singkat: SOA klasik juga berorientasi layanan, tetapi cenderung memakai layanan yang lebih besar dan integrasi terpusat (misalnya enterprise service bus). Serverless mengemas logika menjadi fungsi yang dikelola penuh oleh platform. Keduanya tidak dibahas lebih jauh.

## 3. Perbandingan Struktur

| Aspek | Monolitik | Microservice |
|---|---|---|
| Basis kode | Satu repositori/proyek besar | Banyak basis kode kecil (atau monorepo dengan batas tegas) |
| Unit deployment | Satu | Satu per layanan |
| Batas modul | Logis, mudah dilanggar | Fisik (batas proses dan jaringan) |
| Pemahaman sistem | Mudah ditelusuri secara utuh di awal, makin sulit saat membesar | Setiap layanan mudah dipahami, gambaran keseluruhan lebih sulit |
| Teknologi | Umumnya satu stack | Bisa berbeda per layanan (polyglot) |

Kelebihan monolitik terletak pada kesederhanaan: satu IDE, satu build, satu proses untuk di-debug. Kelemahannya muncul ketika kode tumbuh besar. Tanpa disiplin, batas antarmodul memudar dan sistem menjadi "big ball of mud", di mana perubahan kecil menyebar ke banyak tempat.

Microservice memaksa batas yang tegas karena modul dipisahkan secara fisik. Imbalannya, kompleksitas berpindah dari dalam kode ke ruang antarlayanan: kontrak API, versi, dan jaringan.

## 4. Deployment dan Rilis

**Frekuensi rilis.** Pada monolit, setiap perubahan, sekecil apa pun, membutuhkan build dan deployment seluruh aplikasi. Ketika banyak tim berkontribusi ke basis kode yang sama, rilis cenderung dikumpulkan dan dijadwalkan, sehingga frekuensinya turun. Microservice memungkinkan tiap tim merilis layanannya sendiri kapan saja, sehingga frekuensi rilis bisa jauh lebih tinggi.

**Risiko.** Rilis monolit membawa risiko besar dalam satu paket: satu bug di modul laporan bisa menggagalkan rilis fitur pembayaran. Pada microservice, cakupan perubahan per rilis lebih kecil sehingga risiko per rilis rendah. Namun muncul risiko baru, yaitu ketidakcocokan kontrak antarlayanan. Perubahan API yang tidak kompatibel dapat merusak layanan lain yang bergantung padanya.

**Rollback.** Rollback monolit bersifat sederhana secara konsep (kembali ke versi sebelumnya), tetapi ikut membatalkan semua perubahan lain dalam rilis yang sama. Rollback microservice lebih terarah karena hanya menyangkut satu layanan, dengan catatan versi API dan skema data tetap kompatibel ke belakang. Strategi seperti versioning API dan perubahan skema bertahap (expand and contract) menjadi kebutuhan, bukan pilihan.

## 5. Skalabilitas

Monolit diskalakan dengan dua cara: vertikal (menambah CPU dan memori pada server) atau horizontal (menjalankan banyak salinan aplikasi di belakang load balancer). Keduanya menskalakan seluruh aplikasi, termasuk bagian yang tidak sedang sibuk. Jika hanya fitur pencarian yang menerima lonjakan beban, seluruh aplikasi tetap harus digandakan.

Microservice memungkinkan penskalaan selektif. Layanan pencarian bisa dijalankan dalam 20 instans, sementara layanan administrasi cukup dua. Tiap layanan juga bisa memilih jenis sumber daya yang sesuai, misalnya layanan pemrosesan gambar dengan mesin berkapasitas komputasi tinggi.

Perlu dicatat bahwa batas skalabilitas sering kali ada di database, bukan di aplikasi. Monolit yang dirancang stateless dapat diskalakan horizontal dengan cukup baik. Keunggulan microservice paling terasa ketika beban antarbagian sistem sangat timpang atau ketika bagian tertentu butuh karakteristik sumber daya yang berbeda.

## 6. Pengelolaan Data

**Monolit: satu database bersama.** Semua modul membaca dan menulis ke satu database. Konsekuensinya:
- Transaksi ACID lintas modul mudah dilakukan; konsistensi kuat tersedia secara bawaan.
- Join dan laporan lintas domain sederhana.
- Skema menjadi titik keterikatan: perubahan tabel oleh satu modul dapat merusak modul lain.

**Microservice: database per layanan.** Setiap layanan memiliki datanya dan layanan lain hanya boleh mengaksesnya melalui API atau event. Konsekuensinya:
- Layanan bebas memilih jenis penyimpanan dan mengubah skema tanpa koordinasi luas.
- Transaksi lintas layanan tidak lagi bisa memakai transaksi database tunggal.
- Kueri lintas domain harus dikomposisi melalui API atau disiapkan lewat salinan data (read model).

**Konsistensi data.** Microservice umumnya menerima *eventual consistency*: data di layanan yang berbeda akan konsisten, tetapi tidak seketika. Beberapa pola yang umum dipakai:
- **Saga**: transaksi bisnis dipecah menjadi rangkaian transaksi lokal; jika satu langkah gagal, langkah sebelumnya dibatalkan melalui aksi kompensasi (misalnya refund setelah pemesanan gagal).
- **Transactional outbox**: perubahan data dan event yang akan dikirim disimpan dalam satu transaksi lokal, lalu dikirim ke broker secara terpisah agar tidak ada event yang hilang.
- **CQRS dan replikasi read model**: layanan menyimpan salinan data dari layanan lain untuk kebutuhan baca.

Two-phase commit secara teknis mungkin, tetapi jarang dipakai karena mengikat ketersediaan semua layanan yang terlibat. Kesulitan mengelola konsistensi ini adalah salah satu biaya tersembunyi terbesar microservice.

## 7. Komunikasi Antarkomponen

Di dalam monolit, modul saling memanggil lewat fungsi atau metode. Panggilan ini cepat (nanodetik hingga mikrodetik), tidak bisa gagal karena jaringan, dan diverifikasi oleh compiler atau tipe data.

Di microservice, setiap interaksi melewati jaringan. Pilihan umumnya:

| Mekanisme | Sifat | Cocok untuk | Catatan |
|---|---|---|---|
| REST/HTTP + JSON | Sinkron, berbasis sumber daya | API publik, integrasi umum | Mudah dipahami dan di-debug; payload teks relatif besar |
| gRPC | Sinkron (juga mendukung streaming), biner, kontrak via skema | Komunikasi internal berkinerja tinggi | Kontrak ketat dan efisien; butuh tooling khusus untuk inspeksi |
| Message broker (antrean/topik) | Asinkron | Event, pemrosesan latar belakang, decoupling | Pengirim tidak menunggu penerima; perlu menangani duplikasi, urutan, dan pesan gagal |

Perpindahan dari pemanggilan fungsi ke pemanggilan jaringan membawa "fallacies of distributed computing": jaringan tidak selalu andal, latensi tidak nol, dan bandwidth terbatas. Rantai panggilan sinkron yang panjang (A memanggil B, B memanggil C, dan seterusnya) melipatgandakan latensi dan peluang gagal. Karena itu, desain microservice yang sehat cenderung mengurangi ketergantungan sinkron dan memakai pesan asinkron untuk alur yang tidak membutuhkan jawaban segera.

Komunikasi jaringan juga menuntut autentikasi antarlayanan. Pendekatan umum meliputi mutual TLS untuk identitas layanan dan token (misalnya JWT) untuk meneruskan identitas pengguna. Pada monolit, isu ini praktis tidak ada untuk komunikasi internal.

## 8. Ketahanan Sistem

Monolit berbagi satu proses. Kebocoran memori, deadlock, atau beban berlebih di satu modul dapat menjatuhkan seluruh aplikasi. Di sisi lain, jumlah titik kegagalannya sedikit dan perilakunya lebih mudah diprediksi.

Microservice menawarkan isolasi kegagalan: jika layanan rekomendasi mati, halaman produk tetap bisa tampil tanpa rekomendasi. Namun isolasi ini tidak datang otomatis. Tanpa perlindungan, kegagalan satu layanan dapat merambat (cascading failure) ketika layanan pemanggil menunggu terlalu lama, kehabisan thread, lalu ikut gagal. Pola ketahanan yang biasa dipakai:
- **Timeout** pada setiap panggilan jaringan.
- **Retry dengan backoff** untuk kegagalan sementara, disertai idempotensi agar pengulangan aman.
- **Circuit breaker** untuk berhenti memanggil layanan yang sedang bermasalah.
- **Bulkhead** untuk membatasi sumber daya per dependensi.
- **Fallback/graceful degradation** untuk menyajikan fungsi terbatas.

Kesimpulannya, microservice berpotensi lebih tangguh, tetapi hanya jika pola-pola tersebut diterapkan dengan disiplin. Microservice yang dirancang buruk justru bisa kurang andal daripada monolit, karena ketersediaan gabungan dari banyak layanan yang saling bergantung secara sinkron lebih rendah daripada ketersediaan tiap layanan.

## 9. Kompleksitas Operasional

| Kebutuhan | Monolit | Microservice |
|---|---|---|
| Monitoring | Satu aplikasi, metrik terpusat | Banyak layanan, perlu dashboard dan alert per layanan serta pandangan agregat |
| Logging | Log dari satu proses, mudah dicari | Log tersebar; perlu agregasi terpusat dan correlation ID |
| Tracing | Stack trace cukup untuk sebagian besar kasus | Distributed tracing dibutuhkan untuk mengikuti satu permintaan lintas layanan |
| Deployment | Satu pipeline | Banyak pipeline, otomatisasi wajib |
| Konfigurasi dan service discovery | Sederhana | Perlu mekanisme penemuan layanan dan konfigurasi terdistribusi |
| Kematangan DevOps | Sedang | Tinggi; otomatisasi, observabilitas, dan budaya "you build it, you run it" |

Ini adalah titik di mana banyak organisasi meremehkan microservice. Debugging yang dulu cukup dengan membaca satu stack trace kini menjadi penelusuran lintas layanan, antrean, dan log yang berbeda. Tanpa investasi pada platform dan observabilitas, tim akan menghabiskan waktu lebih banyak untuk memadamkan masalah operasional daripada membangun fitur.

## 10. Dampak ke Tim dan Organisasi

**Conway's Law** menyatakan bahwa organisasi cenderung menghasilkan sistem yang strukturnya meniru struktur komunikasi organisasi itu sendiri. Implikasinya berlaku dua arah:
- Tim tunggal yang erat cenderung menghasilkan monolit, dan itu wajar.
- Jika ingin arsitektur berupa layanan-layanan independen, struktur tim juga perlu dibentuk sesuai batas layanan. Pendekatan ini sering disebut *Inverse Conway Maneuver*.

**Pada monolit**, banyak tim bekerja di basis kode yang sama. Seiring bertambahnya pengembang, muncul konflik merge, antrean rilis, dan kebutuhan koordinasi yang tinggi. Kepemilikan kode sering kabur.

**Pada microservice**, setiap layanan dimiliki satu tim yang bertanggung jawab penuh: desain, pengembangan, deployment, dan operasional. Tim bisa bergerak mandiri, dan ukuran ideal biasanya kecil (sering dirujuk sebagai "two-pizza team"). Konsekuensinya:
- Butuh kontrak dan komunikasi antar-tim yang jelas untuk perubahan API.
- Butuh standar bersama (logging, keamanan, observabilitas) agar layanan tidak berkembang terlalu liar.
- Risiko silo pengetahuan dan duplikasi solusi di antara tim.

Microservice pada dasarnya adalah solusi untuk masalah skala organisasi. Bagi tim yang terdiri dari lima pengembang, manfaat otonomi tim hampir tidak ada, sementara biayanya tetap dibayar.

## 11. Biaya

**Infrastruktur.** Monolit umumnya lebih hemat: lebih sedikit proses, lebih sedikit lalu lintas jaringan, dan tooling lebih sederhana. Microservice membutuhkan sumber daya tambahan untuk tiap layanan (overhead runtime), komponen pendukung seperti broker pesan, gateway, sistem observabilitas, dan lebih banyak database. Di sisi lain, penskalaan selektif dapat menekan biaya ketika beban sangat timpang antarbagian sistem.

**Sumber daya manusia.** Microservice menuntut keahlian sistem terdistribusi dan DevOps/platform engineering yang lebih mahal dan langka. Organisasi sering memerlukan tim platform khusus. Monolit bisa dikelola oleh tim generalis.

**Waktu pengembangan.** Pada tahap awal, monolit jauh lebih cepat: tidak ada kontrak antarlayanan, tidak ada infrastruktur terdistribusi, dan refactoring lintas modul mudah. Pada skala besar dengan banyak tim, keadaannya bisa berbalik: monolit melambat karena koordinasi, sedangkan microservice memungkinkan pengembangan paralel. Titik baliknya tidak pasti dan bergantung pada ukuran tim, kompleksitas domain, dan kualitas desain.

## 12. Kriteria Pemilihan

**Monolitik lebih tepat ketika:**
- Produk masih di tahap awal dan domain bisnis belum stabil; batas layanan yang ditetapkan terlalu dini mahal untuk diubah.
- Tim kecil (kira-kira satu hingga beberapa tim kecil).
- Kebutuhan skala dapat dipenuhi dengan menggandakan aplikasi secara utuh.
- Konsistensi data kuat sangat penting dan transaksinya banyak lintas domain.
- Kematangan DevOps dan observabilitas organisasi masih terbatas.

**Microservice lebih tepat ketika:**
- Banyak tim perlu merilis secara independen dan koordinasi di satu basis kode sudah menjadi hambatan nyata.
- Domain bisnis sudah dipahami dengan baik dan batas kontekstualnya jelas.
- Bagian sistem tertentu memiliki kebutuhan skala, ketersediaan, atau teknologi yang sangat berbeda.
- Organisasi sudah memiliki otomatisasi deployment, observabilitas, dan budaya kepemilikan operasional.

Prinsip praktis yang sering dianjurkan adalah "monolith first": mulai dari monolit yang tertata baik, lalu pisahkan layanan ketika kebutuhan nyata muncul. Pengecualiannya adalah organisasi yang sudah berpengalaman dan memahami domainnya sejak awal.

## 13. Strategi Migrasi dari Monolit ke Microservice

Migrasi sebaiknya dilakukan bertahap, bukan menulis ulang total (big bang rewrite). Penulisan ulang total berisiko tinggi karena sistem lama tetap harus dipelihara, sementara sistem baru belum terbukti.

**Pola Strangler Fig.** Diambil dari analogi pohon ara pencekik yang tumbuh mengelilingi pohon inang hingga menggantikannya. Langkah umumnya:
1. Pasang lapisan perantara (proxy atau API gateway) di depan monolit, sehingga semua permintaan melewati satu titik.
2. Pilih satu kapabilitas yang batasnya jelas dan nilai bisnisnya tinggi atau sering berubah.
3. Bangun kapabilitas itu sebagai layanan baru.
4. Alihkan lalu lintas kapabilitas tersebut dari monolit ke layanan baru, bisa secara bertahap.
5. Hapus kode lama dari monolit setelah layanan baru stabil.
6. Ulangi untuk kapabilitas berikutnya sampai monolit mengecil atau tinggal inti yang memang layak dipertahankan.

**Pola pendukung:**
- **Branch by abstraction**: buat abstraksi di dalam monolit di sekitar fungsi yang akan dipindahkan, lalu ganti implementasinya ke pemanggilan layanan baru tanpa mengganggu pemanggil.
- **Anti-corruption layer**: lapisan penerjemah agar model domain layanan baru tidak tercemar model lama monolit.
- **Pemisahan data bertahap**: mulai dengan memisahkan kepemilikan tabel di dalam database yang sama, lalu memindahkannya ke database layanan; sinkronisasi sementara dapat dilakukan lewat event atau change data capture.
- **Parallel run**: menjalankan logika lama dan baru bersamaan dan membandingkan hasilnya sebelum beralih penuh.

**Hal yang perlu diwaspadai:**
- **Distributed monolith**: layanan sudah terpisah tetapi masih berbagi database atau harus dideploy bersamaan. Ini menggabungkan kelemahan kedua arsitektur.
- Memotong layanan terlalu kecil sehingga satu fitur membutuhkan perubahan di banyak layanan.
- Memulai migrasi tanpa fondasi observabilitas dan otomatisasi.

## 14. Opsi Tengah: Modular Monolith

Modular monolith adalah monolit yang dideploy sebagai satu unit, tetapi di dalamnya terbagi menjadi modul-modul dengan batas tegas sesuai domain bisnis. Setiap modul memiliki antarmuka publik yang jelas, menyembunyikan detail internalnya, dan idealnya memiliki skema atau tabel datanya sendiri yang tidak diakses langsung oleh modul lain.

**Keunggulan:**
- Mempertahankan kesederhanaan operasional monolit: satu deployment, pemanggilan in-process, transaksi lokal.
- Mendapatkan sebagian manfaat microservice: batas domain jelas, kepemilikan modul per tim, dan kode yang lebih mudah dipahami.
- Menjadi titik awal yang baik untuk migrasi; modul yang batasnya sudah bersih jauh lebih mudah diekstrak menjadi layanan.

**Keterbatasan:**
- Tetap satu unit deployment dan satu siklus rilis.
- Tidak ada penskalaan selektif dan isolasi kegagalan per modul.
- Batas modul hanya terjaga jika ada disiplin dan alat pemeriksa aturan dependensi; tanpa itu, modul mudah saling bergantung kembali.

Bagi banyak organisasi, modular monolith adalah pilihan paling seimbang: cukup terstruktur untuk tumbuh, cukup sederhana untuk dijalankan tim kecil, dan membuka jalan menuju microservice bila kelak benar-benar dibutuhkan.

## 15. Ringkasan Perbandingan

| Aspek | Monolitik | Modular Monolith | Microservice |
|---|---|---|---|
| Struktur | Satu basis kode, batas lemah | Satu basis kode, batas modul tegas | Banyak layanan terpisah |
| Deployment | Satu unit, rilis terkoordinasi | Satu unit | Independen per layanan |
| Rollback | Sederhana, tapi seluruh rilis | Sama dengan monolit | Per layanan, butuh kompatibilitas kontrak |
| Skalabilitas | Seluruh aplikasi | Seluruh aplikasi | Per layanan |
| Data | Satu database, konsistensi kuat | Satu database, kepemilikan per modul | Database per layanan, eventual consistency |
| Komunikasi | Pemanggilan fungsi | Pemanggilan via antarmuka modul | REST, gRPC, message broker |
| Ketahanan | Satu kegagalan dapat menjatuhkan semua | Sama dengan monolit | Isolasi kegagalan jika pola ketahanan diterapkan |
| Operasional | Sederhana | Sederhana | Kompleks; butuh observabilitas dan DevOps matang |
| Tim | Cocok untuk tim kecil | Cocok untuk tim kecil hingga menengah | Cocok untuk banyak tim otonom |
| Biaya awal | Rendah | Rendah | Tinggi |

## 16. Penutup

Tidak ada arsitektur yang unggul secara mutlak. Monolit menawarkan kesederhanaan dan kecepatan di awal, sementara microservice menawarkan otonomi tim, penskalaan selektif, dan isolasi kegagalan dengan harga kompleksitas sistem terdistribusi. Pertanyaan yang tepat bukan "mana yang lebih modern", melainkan "masalah apa yang sedang dihadapi dan apakah organisasi siap menanggung biayanya". Bagi sebagian besar tim, memulai dari modular monolith dan memisahkan layanan secara bertahap dengan pola Strangler Fig adalah jalur yang paling aman.
