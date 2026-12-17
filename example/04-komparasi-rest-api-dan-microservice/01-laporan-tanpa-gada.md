# Kajian Teknis: Perbandingan REST API dan Arsitektur Microservices

> [!NOTE]
> Contoh ini dibuat **tanpa** memakai skill Gada Wisesa. Bandingkan langsung dengan hasil pada topik yang sama di [02-laporan-dengan-gada.md](02-laporan-dengan-gada.md).

**Tanggal:** 18 Desember 2026  
**Topik:** Analisis Komparatif, Relasi Arsitektural, dan Panduan Pengambilan Keputusan antara REST API dan Microservices

---

## 1. Ringkasan Eksekutif

Dalam praktik rekayasa perangkat lunak, **REST API** dan **Microservices** sering kali diperbandingkan seolah-olah keduanya merupakan dua alternatif arsitektur yang saling meniadakan (*mutually exclusive*). Kajian ini meluruskan miskonsepsi tersebut sekaligus membedah perbedaan fundamental, irisan fungsi, kelebihan, kekurangan, serta konteks penerapan keduanya.

Temuan utama dari kajian ini dapat dirangkum sebagai berikut:

1. **Beda Lapisan Abstraksi:** REST API adalah *gaya arsitektur komunikasi dan antarmuka* (bagaimana klien dan server bertukar data melalui HTTP), sedangkan Microservices adalah *gaya arsitektur sistem* (bagaimana sebuah aplikasi dipecah menjadi layanan-layanan otonom yang dapat dikembangkan dan dideploy secara terpisah).
2. **Bersifat Komplementer, Bukan Kompetitor:** Keduanya sangat sering digunakan bersamaan. Sebuah sistem Microservices lazim mengekspos REST API sebagai kontrak komunikasinya, sementara sebuah aplikasi Monolit pun dapat—dan sangat umum—menyediakan REST API.
3. **Bukan Satu-Satunya Pasangan:** Microservices tidak wajib menggunakan REST API. Untuk komunikasi internal berlatensi rendah atau alur asinkron, Microservices sering menggunakan gRPC, GraphQL, atau *message broker* (seperti Apache Kafka dan RabbitMQ).
4. **Keputusan Arsitektur Harus Berbasis Konteks:** Menerapkan REST API hampir selalu relevan pada aplikasi web/mobile modern, sedangkan mengadopsi Microservices membawa beban kompleksitas terdistribusi yang hanya sepadan ketika skala organisasi, kompleksitas domain, dan kebutuhan skalabilitas benar-benar menuntutnya.

---

## 2. Latar Belakang dan Klarifikasi Konseptual

Pertanyaan *"Lebih baik pakai REST API atau Microservices?"* merupakan salah satu pertanyaan yang paling sering muncul pada tahap perancangan sistem, terutama di tim yang sedang bertransisi dari aplikasi monolitik tradisional menuju arsitektur modern.

Secara teknis, membandingkan REST API dan Microservices secara langsung mirip dengan membandingkan **bahasa Inggris** dengan **struktur organisasi perusahaan**:
- **REST API** menentukan *bahasa dan tata cara pertukaran pesan* antar komponen perangkat lunak.
- **Microservices** menentukan *bagaimana perusahaan/sistem dibagi menjadi departemen-departemen kecil yang mandiri*.

```mermaid
flowchart TB
    subgraph LapisanSistem["Lapisan Arsitektur Sistem (Struktur Aplikasi)"]
        M["Arsitektur Monolitik / Modular Monolith"]
        MS["Arsitektur Microservices"]
    end

    subgraph LapisanKomunikasi["Lapisan Antarmuka & Komunikasi (Protokol/Kontrak)"]
        R["REST API (HTTP/JSON)"]
        G["gRPC (HTTP/2 + Protobuf)"]
        GQ["GraphQL"]
        MQ["Event-Driven / Message Broker (Kafka, RabbitMQ)"]
    end

    M --> R
    M --> GQ
    MS --> R
    MS --> G
    MS --> GQ
    MS --> MQ
```

Karena berada pada lapisan yang berbeda, perbandingan yang akurat perlu dilakukan dengan memahami:
1. Apa ruang lingkup dan tanggung jawab masing-masing konsep.
2. Bagaimana konsekuensi teknis ketika memilih **Monolit + REST API** dibandingkan **Microservices (dengan REST API maupun protokol lain)**.

---

## 3. Definisi dan Prinsip Dasar

### 3.1 REST API (Representational State Transfer)

**REST** pertama kali diperkenalkan oleh Roy Fielding dalam disertasinya pada tahun 2000 sebagai gaya arsitektur untuk sistem hipermedia terdistribusi. **REST API** (atau *RESTful API*) adalah antarmuka pemrograman aplikasi yang mematuhi batasan (*constraints*) REST dan umumnya berjalan di atas protokol HTTP/HTTPS.

Enam batasan utama REST meliputi:
1. **Client-Server:** Pemisahan tanggung jawab antara antarmuka pengguna (*client*) dan penyimpanan/logika data (*server*) sehingga keduanya dapat berkembang secara independen.
2. **Stateless:** Setiap permintaan (*request*) dari klien harus membawa seluruh informasi yang diperlukan agar server dapat memahaminya; server tidak menyimpan konteks sesi klien di antara permintaan.
3. **Cacheable:** Respons harus secara eksplisit menyatakan apakah data boleh di-*cache* atau tidak untuk meningkatkan efisiensi dan mengurangi beban server.
4. **Uniform Interface:** Antarmuka yang seragam dan terstandar menggunakan identifikasi sumber daya (*URI/Resource*), manipulasi melalui representasi (umumnya JSON), pesan yang mendeskripsikan dirinya sendiri (*self-descriptive messages* via HTTP method & status code), serta HATEOAS.
5. **Layered System:** Klien tidak perlu mengetahui apakah ia terhubung langsung ke server akhir atau melalui perantara seperti *load balancer*, *proxy*, atau *API Gateway*.
6. **Code on Demand (Opsional):** Server dapat memperluas fungsionalitas klien secara dinamis dengan mengirimkan kode yang dapat dieksekusi (misalnya skrip).

Dalam praktiknya, REST API memetakan operasi CRUD ke metode HTTP standar: `GET` (membaca), `POST` (membuat), `PUT`/`PATCH` (memperbarui), dan `DELETE` (menghapus) terhadap *resource* berbasis kata benda (misalnya `/api/v1/orders/42`).

### 3.2 Arsitektur Microservices

**Microservices** adalah pendekatan arsitektur perangkat lunak di mana sebuah sistem besar dibangun sebagai sekumpulan layanan kecil yang longgar keterikatannya (*loosely coupled*), kohesif tinggi, dan terorganisasi di sekitar kapabilitas bisnis (*business capabilities*).

Karakteristik inti Microservices meliputi:
1. **Dekomposisi Berbasis Domain (*Bounded Context*):** Setiap layanan bertanggung jawab atas satu domain bisnis yang jelas (misalnya *Auth Service*, *Catalog Service*, *Order Service*, *Payment Service*), selaras dengan konsep *Domain-Driven Design (DDD)*.
2. **Independent Deployability:** Setiap layanan dapat dibangun, diuji, dirilis, dan diskalakan tanpa perlu melakukan *redeploy* pada layanan lainnya.
3. **Desentralisasi Manajemen Data (*Database per Service*):** Setiap layanan memiliki dan mengelola basis datanya sendiri. Layanan lain tidak boleh mengakses tabel database layanan lain secara langsung, melainkan harus melalui API atau *event*.
4. **Kebebasan Teknologi (*Polyglot Architecture*):** Setiap layanan dapat memilih bahasa pemrograman, *framework*, dan jenis database (SQL, NoSQL, *graph*, *time-series*) yang paling sesuai dengan masalahnya.
5. **Ketahanan dan Isolasi Kegagalan (*Fault Isolation*):** Kegagalan pada satu layanan (misalnya *Recommendation Service*) tidak semestinya melumpuhkan layanan kritis lainnya (misalnya *Checkout Service*), dengan dukungan pola seperti *circuit breaker*, *retry*, dan *bulkhead*.
6. **Otomatisasi Infrastruktur dan Observabilitas:** Menuntut *CI/CD pipeline* yang matang, kontainerisasi/orkestrasi (misalnya Docker & Kubernetes), *centralized logging*, *metrics*, dan *distributed tracing*.

---

## 4. Analisis Perbandingan Multi-Dimensi

### 4.1 Tabel Perbandingan Konseptual dan Teknis

| Dimensi | REST API | Arsitektur Microservices |
| :--- | :--- | :--- |
| **Kategori Konsep** | Gaya arsitektur komunikasi / kontrak antarmuka (API) | Gaya arsitektur sistem / struktur aplikasi backend |
| **Fokus Utama** | Cara pertukaran data yang terstandar, *stateless*, dan interoperabel antar klien dan server | Cara memecah, mengelola, menskalakan, dan merilis sistem kompleks secara independen |
| **Lingkup Penerapan** | Lapisan antarmuka jaringan (HTTP/HTTPS) | Keseluruhan siklus hidup sistem (kode, database, *deployment*, jaringan, dan struktur tim) |
| **Ketergantungan Arsitektur** | Dapat dipakai di Monolit, Modular Monolith, Serverless, maupun Microservices | Tidak bergantung pada REST; dapat memakai REST, gRPC, GraphQL, atau *event streaming* |
| **Manajemen Data** | Tidak mengatur arsitektur penyimpanan (hanya mengatur representasi data saat transit) | Menuntut *database per service* dan konsistensi data terdistribusi (*eventual consistency*) |
| **Skalabilitas** | Mendukung skalabilitas horizontal pada lapis server berkat sifat *stateless* dan *caching* | Memungkinkan skalabilitas granular (*fine-grained*) hanya pada layanan yang mengalami lonjakan trafik |
| **Kompleksitas Implementasi** | Rendah hingga menengah; standar HTTP sudah dipahami luas oleh hampir semua pengembang | Tinggi; melibatkan *service discovery*, *distributed tracing*, orkestrasi, transaksi terdistribusi, dan *network resilience* |
| **Latensi & Overhead Jaringan** | Bergantung pada ukuran payload (JSON) dan jumlah *round-trip* HTTP | Bertambah karena komunikasi antar-modul yang tadinya berupa pemanggilan fungsi di memori berubah menjadi panggilan jaringan (*network hops*) |
| **Pengujian (Testing)** | Relatif mudah dengan *unit test*, *integration test*, dan *contract/API testing* (OpenAPI/Swagger) | Lebih kompleks; membutuhkan *contract testing*, *service virtualization/mocking*, dan *end-to-end testing* lintas layanan |
| **Dampak ke Organisasi Tim** | Memisahkan kerja tim *frontend/mobile* dan *backend* melalui kontrak API yang jelas | Memungkinkan tim otonom lintas fungsi (*two-pizza teams*) memiliki layanan secara *end-to-end* (*Conway's Law*) |
| **Biaya Operasional Awal** | Rendah (dapat berjalan pada satu server atau *instance* tunggal) | Tinggi (membutuhkan klaster, *monitoring*, *API Gateway*, *CI/CD* multi-layanan, dan tenaga *DevOps/SRE*) |

---

### 4.2 Pendalaman Aspek Kritis

#### A. Performa dan Latensi
- Pada **Monolit + REST API**, klien mengirim satu permintaan REST ke server, lalu seluruh orkestrasi antar-modul (misalnya cek stok, hitung diskon, buat pesanan) terjadi di dalam satu proses memori (*in-process call*) dengan latensi sub-milidetik.
- Pada **Microservices**, satu permintaan dari klien dapat memicu rantai komunikasi antar beberapa layanan (misalnya `API Gateway → Order Service → Inventory Service → Payment Service`). Jika seluruh komunikasi internal tersebut menggunakan REST/HTTP/JSON secara sinkron, terjadi akumulasi latensi jaringan, biaya serialisasi/deserialisasi JSON berulang, dan risiko *cascading failure*.

#### B. Konsistensi Data dan Transaksi
- **REST API** sendiri tidak menentukan model transaksi. Bila berjalan di atas satu database monolitik, pengembang bisa langsung mengandalkan transaksi **ACID** bawaan RDBMS.
- **Microservices** memisahkan database per layanan. Transaksi lintas layanan tidak dapat lagi memakai *JOIN* SQL atau transaksi ACID tradisional secara mudah. Tim harus menerapkan pola seperti **Saga Pattern** (koreografi atau orkestrasi), **Outbox Pattern**, dan menerima model **Eventual Consistency** beserta mekanisme kompensasi (*compensating transaction*) saat terjadi kegagalan di tengah proses.

#### C. Keamanan (Security)
- Keamanan pada **REST API** berfokus pada autentikasi dan otorisasi per *endpoint* (misalnya OAuth 2.0, OIDC, JWT, API Key), enkripsi transport (TLS/HTTPS), validasi input, serta *rate limiting*.
- Keamanan pada **Microservices** mencakup seluruh keamanan REST API di sisi eksternal (*North-South traffic*), ditambah pengamanan komunikasi antar-layanan (*East-West traffic*) menggunakan *mutual TLS (mTLS)*, manajemen *secrets* terdistribusi, *service mesh*, serta prinsip *zero-trust* antar layanan.

#### D. Tata Kelola dan Evolusi Kontrak
- Evolusi **REST API** dikelola lewat *API versioning* (seperti `/v1/`, `/v2/` atau melalui *header*), spesifikasi OpenAPI, dan kebijakan *backward compatibility*.
- Evolusi **Microservices** jauh lebih sensitif terhadap perubahan kontrak karena satu layanan bisa dikonsumsi oleh puluhan layanan lain secara bersamaan. Perubahan yang tidak kompatibel (*breaking change*) dapat memutus rantai bisnis jika tidak dikawal oleh *consumer-driven contract testing* dan strategi rilis bertahap (*canary* / *blue-green deployment*).

---

## 5. Hubungan dan Sinergi: Bagaimana Keduanya Bekerja Bersama

Dalam arsitektur produksi modern, pertanyaan yang tepat bukanlah memilih salah satu, melainkan menentukan **pola kombinasi** yang paling sesuai. Berikut adalah tiga pola utama yang umum ditemui di industri:

```mermaid
flowchart LR
    subgraph Pola1["Pola 1: Monolit + REST API"]
        C1["Web / Mobile Client"] -->|REST / JSON| M1["Aplikasi Monolitik"]
        M1 --> DB1[("Single Database")]
    end

    subgraph Pola2["Pola 2: Microservices + REST API"]
        C2["Web / Mobile Client"] -->|REST / JSON| GW2["API Gateway"]
        GW2 -->|REST| S2A["Order Service"]
        GW2 -->|REST| S2B["Catalog Service"]
        S2A -->|REST| S2B
        S2A --> DB2A[("Order DB")]
        S2B --> DB2B[("Catalog DB")]
    end

    subgraph Pola3["Pola 3: Microservices Hybrid (Best Practice Skala Besar)"]
        C3["Web / Mobile Client"] -->|REST / GraphQL| GW3["API Gateway / BFF"]
        GW3 -->|gRPC| S3A["Order Service"]
        GW3 -->|gRPC| S3B["Payment Service"]
        S3A -.->|Async Event / Kafka| S3B
        S3A --> DB3A[("Order DB")]
        S3B --> DB3B[("Payment DB")]
    end
```

### Kapan REST API Cocok Digunakan dalam Microservices?
- **Komunikasi Eksternal (*Client-to-Gateway* / *Public API*):** REST API tetap menjadi standar emas untuk integrasi dengan pihak ketiga, aplikasi web, dan aplikasi mobile karena universal, mudah dibaca manusia, ramah *caching*, dan didukung oleh hampir semua bahasa serta *firewall*.
- **Operasi CRUD Sinkron Sederhana Antar Layanan:** Ketika frekuensi panggilan tidak ekstrem dan kesederhanaan operasional lebih diutamakan daripada efisiensi bandwidth maksimum.

### Kapan Protokol Lain Lebih Unggul di Dalam Microservices?
- **gRPC:** Lebih unggul untuk komunikasi internal (*East-West*) berkecepatan tinggi karena menggunakan HTTP/2, *multiplexing*, kontrak ketat berbasis *Protocol Buffers (Protobuf)*, serta payload biner yang jauh lebih ringan dibanding JSON.
- **Message Broker / Event-Driven (Kafka, RabbitMQ, NATS):** Lebih unggul untuk memutus ketergantungan temporal (*temporal decoupling*) antar layanan. Layanan pengirim cukup menerbitkan *event* (misalnya `OrderCreated`) tanpa harus menunggu layanan lain selesai memproses.
- **GraphQL / BFF (*Backend for Frontend*):** Cocok di lapisan agregasi klien ketika aplikasi frontend/mobile membutuhkan data gabungan dari banyak *microservice* sekaligus tanpa masalah *over-fetching* atau *under-fetching*.

---

## 6. Analisis Kelebihan, Kekurangan, dan Trade-off

### 6.1 REST API

**Kelebihan:**
- **Interoperabilitas Tinggi:** Berbasis HTTP yang didukung universal oleh browser, mobile, server, dan perangkat IoT.
- **Ekosistem Matang:** Didukung luas oleh OpenAPI/Swagger, Postman, *API Gateway*, CDN, dan berbagai *library* standar.
- **Mudah Dipelajari dan Di-debug:** Format JSON mudah dibaca manusia; status error langsung tercermin pada *HTTP status codes* (`200`, `201`, `400`, `401`, `404`, `500`).
- **Efisiensi Cache Bawaan:** Memanfaatkan mekanisme *HTTP caching* (`ETag`, `Cache-Control`) secara langsung.

**Kekurangan dan Keterbatasan:**
- **Over-fetching dan Under-fetching:** Klien sering menerima field yang tidak dibutuhkan atau terpaksa melakukan beberapa permintaan berurutan untuk menyusun satu tampilan layar.
- **Kurang Optimal untuk Real-time / Streaming:** Sifat *request-response* HTTP tidak ideal untuk komunikasi dua arah (*bidirectional streaming*) dibanding WebSocket atau gRPC streaming.
- **Overhead Serialisasi JSON:** Pada komunikasi internal dengan ribuan permintaan per detik (*high-throughput*), parsing teks JSON lebih boros CPU dan bandwidth dibanding format biner.

### 6.2 Arsitektur Microservices

**Kelebihan:**
- **Skalabilitas Presisi:** Hanya layanan yang mengalami beban tinggi (misalnya layanan pencarian atau pembayaran saat *flash sale*) yang perlu ditambah replikanya, sehingga lebih hemat sumber daya komputasi pada skala besar.
- **Kecepatan Rilis Tim Besar:** Puluhan tim dapat merilis fitur ke produksi setiap hari secara independen tanpa saling menunggu jadwal rilis tunggal (*release train*).
- **Isolasi Kegagalan dan Risiko:** Bug atau kebocoran memori pada satu layanan terisolasi pada *container/process* layanan tersebut saja.
- **Fleksibilitas Evolusi Teknologi:** Memungkinkan modernisasi bertahap per layanan tanpa harus menulis ulang seluruh sistem sekaligus.

**Kekurangan dan Risiko (*Pitfalls*):**
- **Distributed Monolith (Anti-Pattern Terbesar):** Jika batas domain dirancang keliru sehingga layanan-layanan tetap harus dideploy bersamaan dan saling bergantung erat, organisasi justru mendapatkan seluruh kesulitan sistem terdistribusi tanpa manfaat independensinya.
- **Kompleksitas Operasional Tinggi:** Membutuhkan *orchestrator* (Kubernetes), *service mesh*, *distributed tracing* (OpenTelemetry/Jaeger), *centralized logging*, dan tim SRE/DevOps yang berpengalaman.
- **Tantangan Debugging:** Melacak satu error yang melewati lima layanan asinkron jauh lebih sulit dibanding menelusuri *stack trace* pada satu aplikasi monolitik.
- **Konsistensi Data Sulit Dijaga:** Penanganan duplikasi pesan (*idempotency*), *retry storm*, dan *partial failure* menjadi tanggung jawab wajib pengembang.

---

## 7. Kerangka Pengambilan Keputusan (*Decision Framework*)

Agar tidak terjebak pada tren teknologi (*hype-driven development*), organisasi dapat menggunakan matriks berikut dalam menentukan arsitektur yang tepat:

| Kondisi Proyek / Organisasi | Rekomendasi Arsitektur Sistem | Rekomendasi Lapisan API / Komunikasi | Alasan Utama |
| :--- | :--- | :--- | :--- |
| **Startup / MVP / Tim Kecil (< 10 engineer)** | **Modular Monolith** | **REST API** (dengan spesifikasi OpenAPI) | Kecepatan iterasi tinggi, biaya infrastruktur rendah, transaksi ACID sederhana, dan mudah di-refactor jika bisnis berubah. |
| **Aplikasi Menengah dengan Domain Jelas (10–30 engineer)** | **Modular Monolith** + ekstraksi selektif layanan kritis (misalnya *Worker/Notification*) | **REST API** untuk klien + *Message Queue* untuk tugas latar belakang | Menghindari *premature microservices* sambil tetap mengisolasi beban kerja berat secara asinkron. |
| **Sistem Skala Besar / Multi-Tim (> 30–50 engineer) dengan Beban Heterogen** | **Microservices** | **REST API / GraphQL** di *API Gateway* + **gRPC / Event-Driven** antar layanan | Mencegah *bottleneck* koordinasi antar tim, memungkinkan rilis paralel, dan optimasi skala per domain. |
| **Integrasi Eksternal / Platform Open API** | Menyesuaikan skala backend (Monolit atau Microservices) | **REST API** (wajib dengan *versioning*, OAuth2, dan *rate limiting*) | Memastikan kemudahan adopsi oleh mitra dan pengembang eksternal. |

### Prinsip Praktis: *"Monolith First"* dan Strategi Migrasi

Banyak praktisi arsitektur perangkat lunak (termasuk Martin Fowler dan Sam Newman) merekomendasikan pendekatan **Modular Monolith First** untuk proyek baru yang batas domainnya belum sepenuhnya stabil:
1. Bangun sistem awal sebagai **Modular Monolith** dengan batas modul internal yang disiplin dan ekspos **REST API** yang bersih ke klien.
2. Identifikasi *bottleneck* nyata (baik dari sisi skalabilitas teknis maupun gesekan koordinasi antar tim).
3. Jika migrasi ke Microservices benar-benar dibutuhkan, lakukan secara bertahap menggunakan **Strangler Fig Pattern**—yaitu memindahkan satu kapabilitas bisnis per waktu di balik *API Gateway* tanpa menghentikan operasional sistem utama (*big-bang rewrite* sangat berisiko gagal).

---

## 8. Kesimpulan dan Rekomendasi

1. **REST API dan Microservices bukan pilihan "salah satu atau lainnya".** REST API menjawab pertanyaan *"bagaimana komponen berkomunikasi?"*, sedangkan Microservices menjawab pertanyaan *"bagaimana sistem dipecah dan dikelola?"*.
2. **REST API hampir selalu menjadi kebutuhan dasar** untuk aplikasi modern, baik yang berarsitektur monolitik maupun microservices, terutama sebagai gerbang komunikasi antara klien (web, mobile, mitra eksternal) dan server.
3. **Microservices adalah solusi untuk masalah skala (organisasi, trafik, dan kompleksitas domain), bukan titik awal default.** Mengadopsi Microservices terlalu dini tanpa kesiapan kultur DevOps, observabilitas, dan pemahaman batas domain hanya akan memperlambat pengembangan dan membengkakkan biaya operasional.
4. **Rekomendasi utama:**
   - Mulailah dengan **Modular Monolith + REST API** yang terstruktur rapi jika tim masih kecil hingga menengah dan domain bisnis masih berkembang.
   - Beralihlah ke **Microservices** secara bertahap hanya ketika independensi *deployment*, isolasi skala, dan otonomi multi-tim telah menjadi kebutuhan bisnis yang nyata.
   - Saat sudah mengadopsi Microservices, kombinasikan **REST API** (atau GraphQL) di lapisan terluar dengan **gRPC** atau **Event-Driven Messaging** untuk komunikasi internal demi menjaga performa dan ketahanan sistem.
