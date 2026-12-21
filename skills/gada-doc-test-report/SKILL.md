---
name: gada-doc-test-report
description: >-
  Workflow penyusunan, pembaruan, retest, dan audit laporan hasil pengujian QA per test case dalam
  format Markdown (UI Test, Functional Test, End-to-End Test) berbasis standar gada-wisesa.
  Gunakan saat membuat atau memperbarui laporan eksekusi pengujian yang mandiri per test case;
  untuk spesifikasi baseline test script gunakan gada-doc-test-script, dan jangan gunakan untuk unit test kode.
---

# Gada Doc Test Report: *Workflow* Laporan Hasil Pengujian QA

Skill **`gada-doc-test-report`** membakukan penyusunan laporan hasil eksekusi pengujian QA dalam format **satu *test case* satu *file* Markdown mandiri**. Skill ini merupakan *workflow* Lapis 2 yang berdiri di atas **`gada-wisesa`** untuk standar Bahasa Indonesia formal (BLUF, kalimat lugas mengalir, anti-*em-dash*, anti-daftar definisi kaku, label UI literal, dan hemat *backtick*).

---

## 1. Alur Kerja Penyusunan

1. **Verifikasi fakta eksekusi.** Pastikan tersedia kode *test case*, jenis uji (`UI`, `FT`, atau `E2E`), lingkungan aktual beserta versi aplikasi, URL, daftar peran dan akun uji, hasil pengamatan tiap kriteria, data uji aktual, serta *screenshot* bukti. Bila ada fakta yang belum lengkap, minta klarifikasi atau tandai kriteria terkait sebagai **Belum Diuji**.
2. **Tentukan status secara deterministik.** Tetapkan status tiap kriteria pada `## Verification`, lalu turunkan status akhir *test case* pada `## Identity` mengikuti urutan prioritas Bagian 3.1.
3. **Pilih bentuk *Test Data* dan *Findings* secara adaptif.** Gunakan `## Test Data` tingkat atas untuk skenario multi-akun atau transaksi bersama (wajib pada E2E dan FT multi-peran), gunakan `#### Test Data` di dalam temuan untuk *input* pemicu khusus, dan hilangkan `## Findings` bila seluruh kriteria **Lulus** tanpa temuan maupun observasi.
4. **Susun dokumen sesuai contoh kanonik.** Buka satu contoh yang cocok pada Bagian 5 sebelum menulis draf agar susunan heading, kolom tabel, dan ritme paragraf presisi.
5. **Tautkan *anchor* internal dan audit akhir.** Pasang tautan *anchor* `#...` untuk setiap kode temuan di dalam *file* yang sama, lalu verifikasi seluruh butir pada [references/panduan-temuan-dan-audit.md](references/panduan-temuan-dan-audit.md) sebelum menyerahkan hasil.

---

## 2. Prinsip Inti

1. **Mandiri penuh (*standalone*) per *file*.** Namai *file* dengan `<CODE>.md` (misalnya `PRD-ADM-UI-01-02-02-01.md`). Setiap *file* harus utuh saat dipindahkan atau dibagikan terpisah: gunakan tautan relatif hanya untuk *anchor* di dalam *file* yang sama (`#...`) dan gambar bukti lokal (`images/...`), tanpa tautan ke dokumen Markdown lain.
2. **Heading Inggris konsisten, prosa Indonesia baku.** Pertahankan nama heading dan judul kolom tabel berbahasa Inggris agar sekeluarga dengan **`gada-doc-test-script`**, sementara seluruh narasi, status, kategori, keparahan, dan langkah ditulis dalam Bahasa Indonesia baku sesuai **`gada-wisesa`**.
3. **Jujur terhadap lingkungan, bukti, dan kewenangan.** Catat penyimpangan lingkungan secara terbuka pada `Environment` (misalnya lokal, bukan *staging*). Nyatakan batas pembuktian bila menemukan indikasi risiko keamanan yang belum dieksploitasi penuh, dan nyatakan bahwa tingkat keparahan merupakan usulan penguji yang perlu dikonfirmasi pemilik produk.
4. **Tulis bersih, aman, dan bebas *placeholder* bising.** Tulis kode *test case*, kode temuan, kode OQ, versi, nama akun, dan nilai uji sebagai teks biasa (gunakan tanda petik ganda untuk nilai spasi atau teks literal) agar bebas *backtick* berlebihan. Hilangkan *password*, *token*, atau kredensial sensitif. Sebut lampiran secara alami (misalnya lampiran tagihan atau lampiran kontrak) tanpa mengulang nama *file* *placeholder*, kecuali nama, format, atau ukuran *file* itu sendiri menjadi pemicu cacat.

---

## 3. Penetapan Status dan Keparahan

### 3.1 Aturan Deterministik Status *Test Case* (`## Identity`)

Evaluasi seluruh baris `## Verification` dari atas ke bawah menggunakan urutan prioritas berikut (berhenti pada kondisi pertama yang terpenuhi).

| Urutan | Kondisi pada `## Verification` | Status Akhir |
| :---: | :--- | :---: |
| 1 | Minimal satu kriteria berstatus **Gagal** (meski ada pula kriteria **Belum Diuji**) | **Gagal** |
| 2 | Tidak ada **Gagal**, dan seluruh kriteria berstatus **Belum Diuji** (terhenti di prasyarat) | **Terblokir** |
| 3 | Tidak ada **Gagal**, sebagian kriteria **Lulus** dan sebagian **Belum Diuji** | **Sebagian** |
| 4 | Seluruh kriteria berstatus **Lulus** | **Lulus** |

### 3.2 Status Kriteria (`## Verification`) dan Usulan Keparahan (`## Findings`)

* **Status kriteria** memakai tiga nilai baku: **Lulus**, **Gagal**, atau **Belum Diuji**.
* **Tingkat keparahan** (usulan penguji) memakai tiga tingkat: **Tinggi** (mengganggu alur inti, integritas data, atau keamanan), **Sedang** (cacat validasi/fungsional penting atau hambatan lingkungan), dan **Rendah** (cacat antarmuka minor atau ketidaksesuaian kosmetik).

---

## 4. Anatomi Dokumen dan Skema Kode

Susun dokumen tanpa YAML *frontmatter* dengan urutan bagian berikut.

### 4.1 `## Identity`

Tabel `Property | Value` berisi enam baris tetap: **Code**, **Environment** (versi aplikasi dan catatan deviasi), **URL**, **Role**, **Status**, dan **Date**. Akun spesifik (`Username`) dicatat pada `## Test Data` atau `#### Test Data`, bukan sebagai satu baris tunggal di sini.

### 4.2 `## Description`

Satu paragraf BLUF yang langsung merangkum status akhir, temuan utama (bertaut *anchor* `#...`), dan cakupan yang berjalan normal. Tambahkan daftar poin ringkas dengan kalimat pengantar alami apabila terdapat catatan metode uji, keterbatasan lingkungan, kriteria yang belum dijalankan, atau data uji yang tersisa pada aplikasi.

### 4.3 `## Test Data` *(Wajib pada E2E dan FT Multi-Peran; Opsional pada Kasus Tunggal)*

Memuat akun dan data transaksi bersama yang dipakai lintas tahap atau lintas temuan melalui dua subjudul sejajar:

* **`### Accounts`** memakai tabel tiga kolom `Role | Name | Username` tanpa kata sandi.
* **`### Data`** memakai tabel dua kolom `Parameter | Value` untuk nomor transaksi, konfigurasi, dan jenis lampiran bersama.

### 4.4 `## Verification`

Seluruh tabel verifikasi memakai tepat **empat kolom**: `Code | Criteria | Status | Notes`.

| Jenis Uji | Pengelompokan Subjudul | Skema Kode |
| :--- | :--- | :---: |
| **User Interface Test** | `### Positive Case` dan `### Negative Case` | `P1`, `P2`, ... dan `N1`, `N2`, ... |
| **Functional Test** | Tabel tunggal langsung di bawah `## Verification` | `C1`, `C2`, ... |
| **End-to-End Test** | Per tahap `### 1. <Nama Tahap>` hingga `### N. <Nama Tahap>` | `S1.1`, `S1.2`, ..., `S4.2` |

### 4.5 `## Findings` *(Adaptif, Muncul Bila Ada Cacat, Hambatan, atau Observasi)*

Buka dengan kalimat pengantar (menyatakan keparahan sebagai usulan penguji) diikuti **tabel rekap empat kolom**: `Code | Category | Severity | Finding`. Gunakan kode gabungan `<KodeKriteria>.F<N>` (`N1.F1`, `P2.F1`, `C3.F1`, `S4.2.F1`, atau `C1-C2.F1` untuk hambatan lintas kriteria), serta `EXP.F<N>` untuk cacat uji tambahan dan `OBS.F<N>` untuk observasi non-cacat.

Uraikan setiap baris rekap dalam urutan yang sama memakai subjudul `### <Code> <Judul Singkat>` dengan urutan subaspek BLUF berikut:

1. **Paragraf konteks dan dampak** (2 hingga 3 kalimat, sertakan rujukan teks polos kode OQ bila ada).
2. **`#### Expected vs Actual`** dalam tabel dua kolom `Expected Result | Actual Result`.
3. **`#### Test Data`** *(opsional)* khusus untuk *input* pemicu spesifik atau akun pada kasus tunggal tanpa `## Test Data` tingkat atas.
4. **`#### Steps to Reproduce`** dalam daftar bernomor yang merujuk peran atau akun secara jelas.
5. **`#### Evidence`** *(opsional)* berupa satu kalimat penunjuk fokus gambar diikuti `![Deskripsi](images/nama-file.png)`.
6. **`#### Follow Up`** berisi satu hingga dua kalimat konkret tentang pihak penanggung jawab dan tindakan perbaikan atau kebutuhan lanjutan.

---

## 5. Rujukan Lanjutan dan Contoh Kanonik

* Baca [references/panduan-temuan-dan-audit.md](references/panduan-temuan-dan-audit.md) saat menentukan kategori temuan, mencatat temuan eksploratif atau observasi, membentuk slug *anchor* internal `#...`, menamai gambar bukti, memperbarui hasil *retest*, dan menjalankan daftar periksa audit akhir.
* Buka contoh kanonik yang sesuai jenis dan status laporan sebelum menulis:
  * [examples/UI-Gagal.md](examples/UI-Gagal.md) untuk UI Test (*Positive/Negative Case*, dua cacat, `#### Test Data`, dan bukti gambar).
  * [examples/FT-Sebagian.md](examples/FT-Sebagian.md) untuk Functional Test berstatus **Sebagian** atau **Terblokir** dengan hambatan lingkungan.
  * [examples/FT-Lulus.md](examples/FT-Lulus.md) untuk laporan ringkas berstatus **Lulus** tanpa `## Findings`.
  * [examples/E2E-Gagal.md](examples/E2E-Gagal.md) untuk End-to-End Test multi-peran dengan `## Test Data` (`Role | Name | Username`), tahapan `S1.1` hingga `S4.2`, dan cacat lintas tahap.
