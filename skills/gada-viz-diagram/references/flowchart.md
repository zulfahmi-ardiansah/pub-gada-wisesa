# *Flowchart*

Gunakan `flowchart` Mermaid dengan tata letak ELK untuk menggambarkan logika keputusan, pemeriksaan status, alur perhitungan, atau alur data di luar BPMN lintas peran dan arsitektur integrasi. Untuk alur integrasi bernomor `I.<n>`, lihat pula aturan penamaan di [integration.md](integration.md#2-diagram-alur-integrasi). Mulai dari *file* contoh [flowchart.txt](../examples/flowchart.txt).

```text
---
config:
  layout: elk
---
flowchart LR
    Mulai(["Pengajuan Diterima"]) --> S1["Pemeriksaan Kelengkapan Berkas"]
    S1 --> G1{"Keputusan Peninjau?"}
    G1 -->|"Setuju"| S2["Pencatatan Persetujuan"]
    G1 -->|"Revisi"| S3["Pengembalian ke Pemohon"]
    G1 -->|"Tolak"| Tolak(["Pengajuan Ditolak"])
    S3 --> S1
    S2 --> DB[("Basis Data<br/>Dokumen")]
    S2 --> P1[["Penerbitan Surat Tugas"]]
    P1 --> Selesai(["Pengajuan Disetujui"])
```

---

## 1. Header dan Arah Alur

Setiap *flowchart* wajib diawali header ELK seperti contoh di atas. Gunakan `flowchart LR` (kiri ke kanan) sebagai arah bawaan. Gunakan `flowchart TD` (atas ke bawah) hanya bila rantai proses terlalu panjang secara horizontal.

---

## 2. Bentuk Node dan Pewarnaan Otomatis

Pada mode rendered SVG, `render.js` mewarnai setiap node berdasarkan bentuk dan posisinya sehingga *file* sumber tidak memuat `classDef`, `class`, atau `style`:

| Makna | Bentuk Mermaid | Contoh | Warna |
| :--- | :--- | :--- | :--- |
| Titik mulai (pemicu alur) | Stadion `([...])` tanpa panah masuk | `Mulai(["Pengajuan Diterima"])` | Hijau |
| Titik akhir (status akhir) | Stadion `([...])` tanpa panah keluar | `Selesai(["Pengajuan Disetujui"])` | Merah |
| Langkah proses | Persegi panjang `[...]` | `S1["Pemeriksaan Kelengkapan Berkas"]` | Biru |
| Keputusan | Belah ketupat `{...}` | `G1{"Keputusan Peninjau?"}` | Oranye |
| Penyimpanan data | Silinder `[(...)]` | `DB[("Basis Data<br/>Dokumen")]` | Oranye |
| Proses lain yang dipanggil | Subrutin `[[...]]` | `P1[["Penerbitan Surat Tugas"]]` | Ungu |

---

## 3. Kaidah Label dan Panah

1. **Bungkus seluruh label dengan tanda kutip ganda** agar tanda baca dan `<br/>` aman dari galat sintaksis.
2. **Label langkah berupa frasa nomina** (`Pemeriksaan Kelengkapan Berkas`, `Pencatatan Persetujuan`). Bila halaman memiliki subbab bernomor, samakan awalannya (`S1["1. Pemeriksaan Kelengkapan Berkas"]` untuk `### 1. Pemeriksaan Kelengkapan Berkas`).
3. **Label awal dan akhir menyatakan kejadian atau status** (`Pengajuan Diterima`, `Pengajuan Ditolak`).
4. **Label keputusan berupa pertanyaan singkat berakhiran `?`** dengan label cabang ringkas (`|"Ya"|`, `|"Tidak"|`, `|"Setuju"|`, `|"Revisi"|`, `|"Tolak"|`).
5. **Pengenal node singkat dan stabil**, misalnya `Mulai`, `Selesai`, `S1`, `G1`, `DB`, `P1`.
6. **Jenis panah.** Gunakan `-->` untuk alur utama dan `-.->` untuk tautan sekunder atau informatif (pencatatan log atau notifikasi). Pastikan setiap cabang keputusan berakhir pada terminal akhir atau proses terpanggil, dan panah balik (`Revisi`) mengarah ke langkah tujuan yang tepat.

---

## 4. Daftar Periksa Visual

Periksa setiap PNG *preview* untuk memastikan kondisi berikut:

1. Titik mulai berwarna hijau, seluruh titik akhir berwarna merah, dan keputusan berwarna oranye.
2. Seluruh label panah terbaca jelas tepat pada garisnya.
3. Tidak ada kotak atau teks yang terpotong; pecah menjadi dua diagram jika alur terlalu padat.
