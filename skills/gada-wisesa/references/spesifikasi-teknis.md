# Profil Dokumen: Spesifikasi Teknis, Arsitektur, RFC, dan ADR

Gunakan profil ini bersama [SKILL.md](../SKILL.md) saat menyusun spesifikasi teknis sistem atau perangkat lunak (*technical specification*), dokumen arsitektur, *Request for Comments* (RFC), atau *Architecture Decision Record* (ADR). Untuk diagram arsitektur, integrasi, *sequence*, *state*, ER, atau *use case* tervalidasi, kombinasikan dengan skill **`gada-diagram`**.

| Apabila Dokumen Lebih Dominan Berisi | Alihkan ke Profil |
| :--- | :--- |
| Kerangka Acuan Kerja (KAK) pengadaan, spesifikasi barang fisik, atau proposal bisnis | [laporan.md](laporan.md) |
| Katalog referensi permanen, kebijakan tata kelola, atau konsep umum organisasi | [wiki.md](wiki.md) |
| Prosedur operasional lintas peran manusia beserta *SLA* bisnis | [sop.md](sop.md) |
| Panduan penggunaan antarmuka aplikasi berbasis tangkapan layar | [user-manual.md](user-manual.md) |

---

## 1. Protokol Kebenaran Kontrak, Kata Kunci Normatif, dan `TBD`

1. **Verifikasi kontrak dari sumber nyata.** Periksa langsung setiap nama tabel, *endpoint*, tipe data, nilai *enum*, kode status HTTP, dan parameter konfigurasi dari kode sumber, berkas skema (*OpenAPI*, *DDL*, *Protobuf*), atau spesifikasi pengguna yang terkonfirmasi. Jangan menebak kontrak antarmuka.
2. **Pengenal teknis tetap literal (Lapis 1).** Tulis seluruh *endpoint*, nama bidang JSON, kode status, nama layanan, variabel lingkungan, dan perintah CLI persis karakter demi karakter dalam format *inline code* (`POST /v1/payments/webhooks`, `idempotency_key`, `409 Conflict`).
3. **Gunakan empat Kata Kunci Normatif baku (adaptasi RFC 2119).** Cetak tebal kata kunci berikut untuk membedakan tingkat kewajiban implementasi tanpa tafsir ganda:

| Kata Kunci | Makna Normatif |
| :---: | :--- |
| **WAJIB** | Syarat mutlak yang harus dipenuhi sepenuhnya agar implementasi dinyatakan patuh spesifikasi. |
| **DILARANG** | Perilaku, skema, atau konfigurasi yang mutlak tidak boleh ada dalam implementasi. |
| **DISARANKAN** | Praktik baku yang seyogianya diterapkan kecuali terdapat alasan teknis terdokumentasi yang kuat. |
| **OPSIONAL** | Kemampuan tambahan yang boleh diimplementasikan tanpa memengaruhi kepatuhan kontrak inti. |

4. **Catat keputusan yang belum final dalam Tabel Keputusan Terbuka (`TBD`).** Apabila suatu parameter, batas *rate limit*, atau pilihan layanan masih terbuka, cantumkan secara eksplisit pada tabel `TBD` dengan pemilik dan tenggatnya alih-alih mengisi asumsi sepihak.

---

## 2. Struktur Spesifikasi Teknis/RFC dan ADR

1. **Spesifikasi Teknis atau RFC.** Susun berurutan mulai dari Metadata Dokumen (`ID`, `Penulis`, `Status`, `Versi Target`), Ringkasan Masalah beserta Sasaran dan Pengecualian Ruang Lingkup (*Non-Goals*), Arsitektur dan Tanggung Jawab Komponen, Kontrak Antarmuka dan Model Data, Kasus Tepi dan Mode Kegagalan, Kebutuhan Nonfungsional Terukur, Rencana *Rollout*, Migrasi, dan *Rollback*, hingga Tabel Keputusan Terbuka (`TBD`).
2. ***Architecture Decision Record* (ADR).** Susun ringkas dalam lima komponen: Metadata (`ID`, `Tanggal`, `Status` dengan nilai baku `Diusulkan`, `Diterima`, atau `Digantikan oleh ADR-XXX`), Konteks, Keputusan, Tabel Perbandingan Alternatif berbasis *trade-off*, dan Konsekuensi.

---

## 3. Templat dan Contoh Markdown Siap Pakai

### 3.1 Contoh Spesifikasi Teknis / RFC (Kontrak, Mode Kegagalan, dan `TBD`)

```markdown
# RFC-024: Penerimaan *Webhook* Pembayaran Idempoten

| Atribut | Nilai |
| :--- | :--- |
| **ID Dokumen** | `RFC-024` |
| **Penulis** | Tim Platform Pembayaran |
| **Status** | Dalam Tinjauan |
| **Target Rilis** | Q4 2026 |

## Sasaran dan Pengecualian Ruang Lingkup (*Non-Goals*)

Layanan **WAJIB** memproses ulang notifikasi *webhook* duplikat dari gerbang pembayaran tanpa menggandakan pencatatan jurnal. Pengelolaan rekonsiliasi manual lintas bank berada di luar cakupan (*non-goal*) dan tetap ditangani modul akuntansi terpisah.

## Kontrak Antarmuka `POST /v1/payments/webhooks`

| Parameter atau Header | Lokasi | Tipe | Ketentuan Validasi |
| :--- | :---: | :---: | :--- |
| `X-Signature-256` | Header | `string` | **WAJIB** valid menggunakan HMAC-SHA256 kunci rahasia mitra; kembalikan `401 Unauthorized` bila gagal |
| `event_id` | Body | `string` | **WAJIB** diisi, maksimal 64 karakter, menjadi kunci unik idempotensi pada tabel `payment_events` |
| `amount_minor` | Body | `integer` | **WAJIB** lebih besar dari `0` dalam satuan terkecil mata uang |

Respons sukses **WAJIB** mengembalikan `202 Accepted` untuk `event_id` baru dan `200 OK` tanpa efek samping ulang untuk `event_id` yang telah diproses.

## Kasus Tepi dan Mode Kegagalan

| Skenario Kegagalan | Kondisi Pemicu | Perilaku Sistem | Strategi Pemulihan |
| :--- | :--- | :--- | :--- |
| Pengiriman ganda serentak | Dua permintaan dengan `event_id` identik tiba bersamaan | Batasan `UNIQUE(event_id)` menolak penyisipan kedua; layanan mengembalikan `200 OK` | Tidak perlu tindakan manual; status tetap konsisten |
| Antrean pesan tidak tersedia | Koneksi ke *message broker* mengalami *timeout* 3 detik | Transaksi penyimpanan lokal dibatalkan dan layanan mengembalikan `503 Service Unavailable` | Mitra pembayaran melakukan *retry* otomatis dengan *exponential backoff* |

## Keputusan Terbuka (`TBD`)

| ID | Pertanyaan Terbuka | Pemilik | Tenggat | Dampak |
| :---: | :--- | :--- | :---: | :--- |
| `TBD-01` | Masa retensi rekaman `payment_events` sebelum diarsipkan ke penyimpanan dingin | Arsitek Data | 20 Oktober 2026 | Menentukan kapasitas indeks tabel utama |
```

### 3.2 Contoh *Architecture Decision Record* (ADR)

```markdown
# ADR-014: Penggunaan *Transactional Outbox* untuk Publikasi Peristiwa Pembayaran

| Atribut | Nilai |
| :--- | :--- |
| **ID** | `ADR-014` |
| **Tanggal** | 12 Oktober 2026 |
| **Status** | Diterima |

## Konteks

Layanan pembayaran memperbarui tabel `transactions` pada PostgreSQL sekaligus menerbitkan peristiwa ke *message broker*. Publikasi langsung setelah *commit* berisiko gagal ketika koneksi jaringan putus sehingga layanan hilir tidak menerima pembaruan status.

## Keputusan

Layanan pembayaran **WAJIB** menulis peristiwa ke tabel `outbox_events` dalam transaksi basis data yang sama dengan pembaruan `transactions`. Proses *relay* terpisah membaca baris berstatus `PENDING` dan mengirimkannya ke *message broker*. Layanan **DILARANG** menerbitkan peristiwa langsung di dalam pengendali HTTP.

## Alternatif yang Dipertimbangkan

| Alternatif | Keunggulan | Kelemahan dan *Trade-Off* | Keputusan |
| :--- | :--- | :--- | :---: |
| *Transactional Outbox* | Jaminan konsistensi atomik tanpa protokol terdistribusi berat | Menambah latensi pengiriman beberapa ratus milidetik dan kebutuhan *relay* | **Dipilih** |
| *Two-Phase Commit* (2PC) | Konsistensi langsung lintas sistem | Menurunkan *throughput*, memicu risiko *lock* panjang saat *broker* lambat | Ditolak |
| Publikasi langsung dengan *retry* memori | Implementasi paling sederhana | Peristiwa hilang permanen apabila proses aplikasi mati sebelum *retry* selesai | Ditolak |

## Konsekuensi

Konsistensi data antara basis data dan *message broker* terjamin dengan jaminan *at-least-once delivery*. Sebagai konsekuensi yang diterima, seluruh konsumen peristiwa **WAJIB** bersifat idempoten dan tim operasional perlu memantau panjang antrean `outbox_events`.
```

---

## 4. Kebutuhan Nonfungsional, *Rollout*, dan Pemetaan Diagram `gada-diagram`

1. **Kebutuhan nonfungsional wajib terukur.** Hindari pernyataan kabur seperti *"sistem harus cepat dan aman"*. Tetapkan metrik terverifikasi untuk keamanan dan otorisasi, target latensi (*p95*/*p99*), kapasitas *throughput*, *observability* (metrik, log terstruktur, *trace*), serta cakupan pengujian otomatis.
2. **Rencana *rollout*, migrasi, dan *rollback*.** Uraikan urutan rilis bertahap (*feature flag* atau *canary*), jaminan kompatibilitas mundur skema basis data (*expand-and-contract*), serta pemicu objektif dan langkah pemulihan *rollback*.
3. **Pemetaan jenis diagram ke `gada-diagram` dan sinkronisasi komponen.**

| Kebutuhan Visual Teknis | Jenis Diagram `gada-diagram` | Referensi di `gada-diagram` |
| :--- | :--- | :--- |
| Topologi layanan, modul utama, dan alur integrasi | `integration` | [integration.md](../../gada-diagram/references/integration.md) |
| Urutan pemanggilan sinkron/asinkron antarlapisan | `sequence` | [sequence.md](../../gada-diagram/references/sequence.md) |
| Siklus hidup status entitas atau transaksi | `state` (`stateDiagram-v2`) | [other-diagrams.md](../../gada-diagram/references/other-diagrams.md) |
| Model relasi entitas basis data | `ER` (`erDiagram`) | [other-diagrams.md](../../gada-diagram/references/other-diagrams.md) |
| Pemetaan aktor dan batasan fungsional sistem | `usecase` | [usecase.md](../../gada-diagram/references/usecase.md) |

Setiap nama komponen, layanan eksternal, atau basis data yang muncul pada diagram wajib tercantum dengan nama identik pada tabel tanggung jawab komponen di bawah diagram.

---

## 5. Daftar Periksa Profil Spesifikasi Teknis

- [ ] Lingkup dokumen jelas memisahkan sasaran yang dikerjakan dan pengecualian (*non-goals*), serta sesuai domain sistem/perangkat lunak.
- [ ] Kata Kunci Normatif (**WAJIB**, **DILARANG**, **DISARANKAN**, **OPSIONAL**) dipakai konsisten tanpa tafsir ganda.
- [ ] Seluruh kontrak antarmuka, skema data, dan kode status terverifikasi dari sumber nyata, sedangkan keputusan terbuka tercatat pada tabel `TBD`.
- [ ] Tabel kasus tepi dan mode kegagalan (untuk RFC/Spesifikasi) atau tabel perbandingan *trade-off* alternatif (untuk ADR) tersedia lengkap.
- [ ] Kebutuhan nonfungsional terukur beserta rencana *rollout*, migrasi, dan *rollback* telah didefinisikan.
- [ ] Seluruh komponen pada diagram (`gada-diagram` atau Mermaid inline) cocok persis dengan tabel tanggung jawab komponen pada teks.
