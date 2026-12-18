# Diagram Arsitektur Sistem dan Alur Integrasi

Diagram integrasi menggunakan `flowchart LR` Mermaid dengan tata letak ELK. Pada mode rendered SVG, `render.js` mewarnai seluruh komponen secara otomatis sehingga *file* sumber tidak boleh memuat `classDef`, `class`, maupun `style`. Awali setiap *file* sumber dengan header ELK:

```text
---
config:
  layout: elk
---
flowchart LR
```

Terdapat dua jenis diagram integrasi:

| Jenis Diagram | Tujuan | *File* contoh |
| :--- | :--- | :--- |
| **Arsitektur Sistem** | Memetakan modul internal, basis data, serta sistem atau layanan eksternal yang bertukar data dengan modul utama | [integration-architecture.txt](../examples/integration-architecture.txt) |
| **Alur Integrasi** | Menggambarkan urutan langkah teknis dan percabangan keputusan pada satu proses integrasi tertentu | [integration-flow.txt](../examples/integration-flow.txt) |

---

## 1. Diagram Arsitektur Sistem

Mulai dari contoh [integration-architecture.txt](../examples/integration-architecture.txt):

```text
---
config:
  layout: elk
---
flowchart LR
    subgraph Platform["Platform Utama"]
        DB[("Basis Data<br/>Utama")]
        subgraph Modul["Sistem Internal"]
            Auth["Modul<br/>Otentikasi"]
            Order["Modul<br/>Manajemen<br/>Pesanan"]
            Billing["Modul<br/>Penagihan"]
        end
        DB <--> Modul
    end

    Payment["Layanan<br/>Payment Gateway"]
    ERP["Sistem<br/>Akuntansi ERP"]
    SMTP["Layanan<br/>Email SMTP"]

    Auth -.->|"Konfigurasi"| Billing
    Order -.->|"Pesanan"| Billing
    Billing <-->|"Status Pembayaran"| Payment
    Billing -->|"Jurnal Transaksi"| ERP
    Billing -->|"Notifikasi"| SMTP
```

Terapkan kaidah berikut agar pewarnaan dan tata letak otomatis bekerja presisi:

1. **Struktur pembungkus.** Gunakan `subgraph Platform["..."]` di bagian luar untuk memuat basis data `DB[("...")]` dan `subgraph Modul["..."]` untuk mengelompokkan modul internal. Hubungkan basis data bersama ke grup modul satu kali lewat `DB <--> Modul` tanpa label.
2. **Konvensi awalan label komponen.** Setiap node adalah komponen (modul, sistem, layanan, atau basis data), bukan objek data. Renderer memberi warna berdasarkan awalan label:
   * Awalan `Modul` menandai modul internal. Modul yang cocok dengan `--main "<Nama Modul>"` (atau `name` pada `metadata.json`/`meta.json` bertanda `"root": true`) diwarnai biru, sedangkan modul internal lain diwarnai abu-abu.
   * Awalan `Sistem` (sistem eksternal) dan `Layanan` (layanan pihak ketiga) diwarnai hijau.
   * Bentuk silinder `[("...")]` (basis data) diwarnai oranye.
   * Pecah label panjang dengan `<br/>` agar setiap baris berisi satu atau dua kata ringkas.
3. **Jenis garis penghubung.** Gunakan panah putus-putus `-.->` untuk pemanfaatan data lintas modul melalui basis data bersama (hanya yang melibatkan modul utama), serta panah penuh `-->` atau `<-->` untuk pertukaran langsung dengan sistem atau layanan eksternal. Arahkan panah dari produsen ke konsumen data.
4. **Label panah ringkas.** Sebutkan objek yang dipertukarkan dalam satu baris singkat **tanpa kata `Data`** dan tanpa protokol teknis (protokol seperti REST API atau webhook cukup ditulis pada tabel daftar proses). Contoh yang tepat: `Konfigurasi`, `Pesanan`, `Faktur Pajak`, `Notifikasi`.
5. **Penempatan komponen.** Deklarasikan sistem dan layanan eksternal di luar `Platform`, dan deklarasikan modul utama di urutan terakhir di dalam `Modul` agar berdekatan dengan sistem eksternal. Tetap tulis panah sesuai arah aliran data sesungguhnya; `render.js` akan menjaga sistem eksternal tetap di sisi kanan lalu membalik ujung panah masuk secara otomatis.
6. **Opsi `--main`.** Sertakan `--main "<Nama Modul>"` saat menjalankan `render.js` di luar repositori yang memiliki `metadata.json`/`meta.json` bertanda `"root": true`.

---

## 2. Diagram Alur Integrasi

Mulai dari contoh [integration-flow.txt](../examples/integration-flow.txt):

```text
---
config:
  layout: elk
---
flowchart LR
    I1["I.1 Pengiriman Permintaan Pembayaran"] --> I2["I.2 Validasi Tanda Tangan Digital"]
    I2 --> G1{"Tanda Tangan Valid?"}
    G1 -->|"Ya"| I3["I.3 Pembaruan Status Tagihan"]
    G1 -->|"Tidak"| I4["I.4 Pencatatan Log Penolakan"]
```

* Beri kode berurutan pada setiap langkah dengan format `I<n>["I.<n> <Label>"]` (atau nomor langkah sesuai konvensi dokumen).
* Gunakan frasa nomina (*pe-an* + objek) untuk nama proses dan langkah, misalnya `Pengiriman Notifikasi Email`, `Validasi Tanda Tangan Digital`, atau `Pembaruan Status Tagihan`.
* Pastikan setiap label langkah sama persis dengan judul subbabnya di halaman dokumen (`### I.<n> <Label>`).
* Nyatakan percabangan keputusan dengan belah ketupat `G<n>{"<Pertanyaan>?"}` beserta label cabang singkat (`Ya`, `Tidak`); renderer mewarnainya sebagai *gateway* oranye.

---

## 3. Daftar Periksa Visual

Periksa setiap PNG *preview* untuk memastikan kondisi berikut:

1. Modul utama berwarna biru, modul internal lain abu-abu, sistem atau layanan eksternal hijau di kanan, dan basis data oranye di kiri.
2. Tidak ada garis panah yang memotong kotak komponen lain atau kotak grup secara tidak rapi.
3. Seluruh label panah tampil satu baris, ringkas, dan terbaca jelas.
4. Seluruh label langkah pada alur integrasi lengkap dan cocok persis dengan judul subbab pada dokumen.
