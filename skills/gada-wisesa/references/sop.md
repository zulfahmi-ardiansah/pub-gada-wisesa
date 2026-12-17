# Profil Dokumen: SOP dan Proses Bisnis

Gunakan profil ini bersama [SKILL.md](../SKILL.md) saat menyusun Prosedur Operasional Standar (SOP), instruksi kerja, atau dokumentasi alur proses bisnis lintas unit (misalnya pengadaan barang dan jasa, pencairan anggaran, verifikasi klaim, maupun layanan administrasi). Untuk diagram proses bisnis BPMN 2.0 atau *flowchart* tervalidasi, kombinasikan dengan skill **`gada-diagram`**.

| Apabila Dokumen Lebih Dominan Berisi | Alihkan ke Profil |
| :--- | :--- |
| Panduan langkah klik antarmuka aplikasi berbasis *screenshot* | [user-manual.md](user-manual.md) |
| Penjelasan kebijakan umum atau konsep organisasi tanpa alur langkah berpelaku | [wiki.md](wiki.md) |
| Spesifikasi antarmuka sistem, skema basis data, RFC, atau ADR perangkat lunak | [spesifikasi-teknis.md](spesifikasi-teknis.md) |

---

## 1. Prinsip Bukti dan Anti-Halusinasi Operasional

1. **Verifikasi peran, wewenang, dan ambang otorisasi.** Seluruh nama jabatan, unit kerja, batas nominal persetujuan, nomor formulir, dan batas waktu (*SLA*) wajib berasal dari kebijakan resmi, pedoman tata kerja, atau konfirmasi langsung pemilik proses.
2. **Tandai ketentuan yang belum ditetapkan.** Apabila *SLA*, batas jumlah revisi, atau pejabat eskalasi belum terkonfirmasi di sumber, tuliskan `[Menunggu penetapan Pemilik Proses]` secara eksplisit alih-alih mengarang angka jam atau hari kerja.
3. **Dokumentasikan bukti kerja nyata.** Setiap akhir prosedur wajib menyebut artefak keluaran yang dapat diaudit (misalnya nomor surat pesanan, formulir bertanda tangan, perubahan status resmi, atau catatan *audit trail*).

---

## 2. Identitas Kendali, Jenis Prosedur, dan Pola Kalimat Operasional

### 2.1 Blok Identitas dan Kendali Dokumen SOP

Cantumkan tabel **Identitas dan Kendali Dokumen SOP** tepat di bawah judul utama (`#`) berisi tujuh atribut wajib: `Nomor SOP`, `Versi`, `Tanggal Berlaku`, `Pemilik Proses`, `Pemicu Awal`, `Kondisi Akhir`, dan `Target Waktu (SLA)`.

### 2.2 Pemisahan SOP Lintas Peran dan Instruksi Kerja Satu Peran

* **SOP Lintas Peran (melibatkan dua peran atau lebih).** Wajib memuat Tabel Peran dan Wewenang, penegasan titik serah terima (*handoff*) antarperan, serta diagram BPMN 2.0 *swimlane* yang dibuat melalui **`gada-diagram`** sebelum uraian tabel prosedur.
* **Instruksi Kerja Satu Peran.** Cukup memuat prasyarat kerja, tabel langkah operasional berurutan untuk peran tunggal tersebut, serta *flowchart* logika keputusan (Mermaid inline atau `gada-diagram`) apabila terdapat percabangan syarat.

### 2.3 Pola Kalimat Operasional Aktif Wajib Berpelaku

Susun setiap langkah tindakan dalam kalimat aktif berpelaku dengan pola baku:

`<Pelaku> + <kata kerja operasional terukur> + <objek> + <syarat atau tenggat>`

Pada uraian naratif, sebutkan subjek pelaku di awal kalimat; sedangkan pada tabel prosedur yang sudah memiliki kolom `Pelaku` terpisah, sel `Tindakan Operasional` cukup dimulai langsung dari kata kerja aktif operasional agar ringkas dan tidak berulang.

| Pola | Contoh Penerapan |
| :--- | :--- |
| **Sesuai standar** (aktif berpelaku) | *"Staf Pengadaan memverifikasi kelengkapan spesifikasi dan tiga surat penawaran pembanding dalam waktu maksimal 1 hari kerja."* |
| **Tidak sesuai** (pasif anonim) | *"Berkas penawaran diverifikasi sebelum disetujui."* (menghilangkan penanggung jawab dan tenggat) |

Pisahkan aktivitas pemeriksaan dan keputusan. Tulis aktivitas pemeriksaan sebagai satu langkah berkode tersendiri, lalu uraikan syarat percabangannya (`Setuju`, `Revisi`, atau `Tolak`) secara eksplisit pada langkah berikutnya atau pada tabel pengecualian.

---

## 3. Templat dan Contoh Markdown Siap Pakai

### 3.1 Contoh Tabel Identitas SOP dan Tabel Peran dan Wewenang

```markdown
# SOP Persetujuan Pengadaan Barang Operasional

| Atribut Kendali | Keterangan |
| :--- | :--- |
| **Nomor SOP** | `SOP-LOG-014` |
| **Versi** | `2.1` |
| **Tanggal Berlaku** | 1 Februari 2026 |
| **Pemilik Proses** | Kepala Divisi Logistik dan Pengadaan |
| **Pemicu Awal** | Unit Pemohon menyerahkan **Formulir Permintaan Pembelian** (`FPB-01`) yang telah disetujui kepala unit |
| **Kondisi Akhir** | **Surat Pesanan Pembelian** terbit kepada pemasok terpilih atau permohonan ditutup dengan status **Ditolak** |
| **Target Waktu (SLA)** | Maksimal 4 hari kerja untuk pengadaan bernilai hingga Rp50.000.000 |

## Peran dan Wewenang

| Peran | Unit Kerja | Wewenang dan Tanggung Jawab Utama |
| :--- | :--- | :--- |
| **Unit Pemohon** | Seluruh unit operasional | Menyusun kebutuhan spesifikasi, mengestimasi anggaran, dan mengajukan `FPB-01` |
| **Staf Pengadaan** | Divisi Logistik dan Pengadaan | Memverifikasi kelengkapan `FPB-01`, menghimpun penawaran pemasok, dan menyusun matriks pembanding |
| **Kepala Divisi Logistik** | Divisi Logistik dan Pengadaan | Memberikan persetujuan akhir pengadaan bernilai hingga Rp50.000.000 dan menandatangani surat pesanan |
```

### 3.2 Contoh Tabel Prosedur Operasional

Hilangkan kolom `No` karena kolom `Kode` (`P.<N>.<n>`) sudah berfungsi sebagai pengenal unik yang selaras dengan diagram BPMN:

```markdown
## Prosedur Pelaksanaan

| Kode | Pelaku | Tindakan Operasional | Masukan dan Keluaran | SLA |
| :---: | :--- | :--- | :--- | :---: |
| `P.1.1` | **Unit Pemohon** | Mengisi **Formulir Permintaan Pembelian** (`FPB-01`) beserta spesifikasi barang dan menyerahkannya kepada **Staf Pengadaan**. | Masukan: Rencana kerja unit<br/>Keluaran: `FPB-01` bertanda tangan kepala unit | Hari ke-0 |
| `P.1.2` | **Staf Pengadaan** | Memeriksa kelengkapan dokumen, mencocokkan pos anggaran pada `Akun 521211`, dan meminta minimal tiga penawaran tertulis dari pemasok terdaftar. | Masukan: `FPB-01`<br/>Keluaran: Matriks Perbandingan Harga (`MPH-01`) | 2 hari kerja |
| `P.1.3` | **Kepala Divisi Logistik** | Meninjau `MPH-01` dan menetapkan keputusan persetujuan, pengembalian revisi, atau penolakan pengadaan. | Masukan: `MPH-01` dan berkas penawaran<br/>Keluaran: Disposisi keputusan tertulis | 1 hari kerja |
```

### 3.3 Contoh Tabel Pengecualian dan Eskalasi

```markdown
## Pengecualian dan Eskalasi

| Kondisi Pengecualian | Dampak | Tindakan Penanganan | Pihak Eskalasi | Status Akhir |
| :--- | :--- | :--- | :--- | :--- |
| Spesifikasi pada `FPB-01` tidak lengkap atau melebihi pagu anggaran | Penundaan permintaan penawaran pemasok | **Staf Pengadaan** mengembalikan `FPB-01` beserta catatan perbaikan kepada **Unit Pemohon** dalam 1 hari kerja | Kepala Unit Pemohon | **Perlu Revisi** (kembali ke `P.1.1`) |
| Pemasok yang memenuhi syarat kurang dari tiga kandidat | Perbandingan harga tidak memenuhi ambang minimal | **Staf Pengadaan** menyusun berita acara keterbatasan pasar dan melampirkan bukti penelusuran pemasok | Kepala Divisi Logistik | **Disetujui Bersyarat** atau **Ditolak** |
| **Kepala Divisi Logistik** berhalangan tugas lebih dari 2 hari kerja | Potensi pelampauan target *SLA* 4 hari kerja | **Staf Pengadaan** meneruskan berkas kepada pejabat pelaksana harian sesuai surat pendelegasian aktif | Direktur Operasional | **Disetujui** atau **Ditolak** |
```

---

## 4. Kasus Tepi dan Sinkronisasi Ketat dengan `gada-diagram`

1. **Batas putaran revisi dan pengadaan darurat.** Tetapkan jumlah maksimal pengembalian revisi (misalnya dua kali) sebelum permohonan ditutup sebagai **Ditolak** agar alur tidak berputar tanpa ujung. Untuk kondisi darurat di luar jam kerja, nyatakan mekanisme persetujuan sementara dan batas waktu pelaporan susulannya.
2. **Sinkronisasi nama peran dan *swimlane*.** Pada SOP lintas peran, setiap nama di kolom `Peran` wajib identik karakter demi karakter dengan label *lane* pada diagram BPMN 2.0 hasil **`gada-diagram`**.
3. **Sinkronisasi kode `P.<N>.<n>` dan cabang *gateway*.** Pastikan setiap kode aktivitas (`P.1.1`, `P.1.2`, `P.1.3`) pada Tabel Prosedur atau heading subbab cocok persis dengan label aktivitas di diagram BPMN (termasuk saat `--strict-codes` aktif). Setiap cabang *gateway* (`Setuju`, `Revisi`, `Tolak`) pada diagram wajib memiliki jalur penanganan tertulis hingga status akhir (*end event* atau *link event*).

---

## 5. Daftar Periksa Profil SOP

- [ ] Tabel Identitas dan Kendali Dokumen SOP memuat lengkap tujuh atribut wajib di bawah judul utama.
- [ ] Pemisahan SOP lintas peran (Tabel Peran + BPMN *swimlane* via `gada-diagram`) vs instruksi kerja satu peran diterapkan tepat.
- [ ] Seluruh langkah prosedur ditulis dengan pola kalimat aktif berpelaku tanpa kalimat pasif anonim.
- [ ] Setiap nama peran, kode langkah `P.<N>.<n>`, dan label cabang *gateway* cocok persis dengan diagram proses.
- [ ] Jalur pengecualian, batas revisi, eskalasi, dan serah terima (*handoff*) terdokumentasi hingga status akhir yang dapat diaudit.
- [ ] Tidak ada angka *SLA* atau batas otorisasi yang dikarang tanpa sumber atau penandaan penetapan pemilik proses.
