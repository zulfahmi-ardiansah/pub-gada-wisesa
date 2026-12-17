# Profil Dokumen: Laporan Formal dan *Executive Brief*

Gunakan profil ini bersama [SKILL.md](../SKILL.md) saat menyusun laporan evaluasi, kajian analisis, proposal keputusan, laporan kinerja periodik, atau ringkasan eksekutif (*executive brief*) lintas bidang seperti bisnis, keuangan, operasional, maupun kebijakan publik.

| Apabila Dokumen Lebih Dominan Berisi | Alihkan ke Profil |
| :--- | :--- |
| Artikel referensi permanen, kebijakan statis, atau basis pengetahuan organisasi | [wiki.md](wiki.md) |
| Prosedur pelaksanaan baku lintas unit beserta peran dan *SLA* | [sop.md](sop.md) |
| Desain arsitektur perangkat lunak, kontrak API, RFC, atau ADR sistem | [spesifikasi-teknis.md](spesifikasi-teknis.md) |

---

## 1. Protokol Integritas Data dan Anti-Halusinasi

1. **Aturan tiga unsur data.** Setiap angka, persentase, perbandingan tren, atau nilai rupiah wajib menyertakan tiga unsur secara eksplisit: nilai beserta satuan atau pembandingnya, periode waktu pengukuran, dan sumber data rujukannya (contoh: *"Biaya distribusi turun 12,4% dibanding kuartal sebelumnya pada Q3 2026 menurut Laporan Realisasi Anggaran Divisi Logistik."*).
2. **Catatan Batasan Data wajib terbuka.** Apabila cakupan sampel tidak menyeluruh, metode pencatatan berubah antarperiode, atau terdapat data yang belum teraudit, tuliskan subbagian atau paragraf **Batasan Data** secara eksplisit sebelum menyajikan rekomendasi.
3. **Larangan angka spekulatif.** Jangan mengarang angka proyeksi penghematan, skor pembobotan alternatif, atau persentase dampak apabila tidak didukung sumber data maupun rumus perhitungan yang diungkapkan secara transparan. Jika data kuantitatif belum tersedia, nyatakan dengan label `Belum tersedia` pada tabel atau gunakan penilaian kualitatif berdasar bukti.

---

## 2. Varian Laporan, Piramida Terbalik, dan Judul Berbasis Temuan

### 2.1 Pemilihan Varian Dokumen

Tentukan varian laporan berdasarkan kedalaman analisis dan durasi baca target pengambil keputusan:

| Aspek | Varian A: *Executive Brief* | Varian B: Laporan Kajian atau Evaluasi Lengkap |
| :--- | :--- | :--- |
| **Panjang sasaran** | 1 hingga 2 halaman padat | Multibab sesuai ruang lingkup evaluasi |
| **Tujuan utama** | Mempercepat keputusan pimpinan atas isu spesifik | Mendokumentasikan bukti empiris, metodologi, dan argumen secara dapat diaudit |
| **Struktur wajib** | Ringkasan Eksekutif (*BLUF*), Matriks Opsi, Risiko Kunci, Keputusan yang Diminta | Ringkasan Eksekutif (*BLUF*), Latar Belakang dan Batasan Data, Metodologi dan Sumber, Temuan dan Analisis, Risiko dan Mitigasi, Rekomendasi dan Rencana Tindak Lanjut |

### 2.2 Aturan *BLUF* dan Judul Berbasis Temuan

1. **Terapkan *BLUF* (*Bottom Line Up Front*).** Kalimat pertama Ringkasan Eksekutif wajib langsung menyampaikan kesimpulan utama atau rekomendasi keputusan beserta dampak terukurnya, bukan pengantar kronologi kegiatan atau latar belakang umum.
2. **Gunakan judul subbab berbasis temuan (*insight-led headings*).** Tulis judul subbab pada bagian temuan yang langsung merangkum kesimpulan pokok subbab tersebut (contoh: `## Konsolidasi Gudang Regional Memangkas Biaya Kirim 14 Persen`), bukan label hampa seperti `## Hasil Analisis` atau `## Pembahasan`.
3. **Satu dimensi evaluasi per subbab.** Kelompokkan pembahasan berdasarkan tema keputusan, faktor penyebab, atau perbandingan opsi agar pimpinan dapat meninjau argumen tanpa menyaring kronologi mentah.

---

## 3. Templat dan Contoh Markdown Siap Pakai

### 3.1 Contoh Ringkasan Eksekutif *BLUF* dan Matriks Perbandingan Opsi

```markdown
## Ringkasan Eksekutif

Konsolidasi tiga gudang cabang di Jawa Bagian Timur menjadi satu pusat distribusi regional (Opsi A) direkomendasikan untuk disetujui pada Triwulan IV 2026 karena menurunkan biaya distribusi tahunan sebesar 14 persen (dari Rp4,9 miliar menjadi Rp4,2 miliar) berdasarkan realisasi pengiriman semester I 2026 dari Laporan Operasional Cabang. Seluruh estimasi belum memasukkan biaya lembur musiman akhir tahun yang datanya dicatat pada bagian Batasan Data.

## Konsolidasi Gudang Regional Memangkas Biaya Kirim 14 Persen

Evaluasi terhadap tiga skenario distribusi wilayah Jawa Bagian Timur disusun berdasarkan realisasi volume pengiriman semester I 2026 dari Laporan Operasional Cabang.

| Aspek Evaluasi | Opsi A: Konsolidasi Gudang Regional | Opsi B: Mitra Logistik Pihak Ketiga | Opsi C: Optimalisasi Armada Internal |
| :--- | :--- | :--- | :--- |
| Estimasi biaya tahunan | Rp4,2 miliar | Rp4,9 miliar | Rp4,6 miliar |
| Waktu transisi operasional | 4 bulan | 2 bulan | 3 bulan |
| Rata-rata waktu kirim antarkota | 1,8 hari kerja | 2,1 hari kerja | 2,4 hari kerja |
| Risiko operasional utama | Kebutuhan investasi sewa awal tinggi | Ketergantungan pada kapasitas mitra saat puncak musim | Keterbatasan jam operasional pengemudi |
| Kesesuaian rekomendasi | **Direkomendasikan** | Alternatif cadangan | Tidak direkomendasikan |
```

### 3.2 Contoh Tabel Risiko dan Mitigasi

Hilangkan kolom `No` karena `ID Risiko` sudah berfungsi sebagai pengenal unik:

```markdown
## Risiko Implementasi dan Strategi Mitigasi

| ID Risiko | Risiko | Dampak | Kemungkinan | Mitigasi | Penanggung Jawab |
| :---: | :--- | :---: | :---: | :--- | :--- |
| `RSK-01` | Keterlambatan serah terima bangunan gudang sewa | Tinggi | Sedang | Tetapkan klausul penalti keterlambatan pada kontrak sewa dan siapkan gudang penyangga 30 hari | Kepala Divisi Umum |
| `RSK-02` | Penolakan penyesuaian jadwal kerja oleh petugas cabang | Sedang | Sedang | Lakukan sosialisasi skema tunjangan operasional 45 hari sebelum tanggal transisi | Manajer Sumber Daya Manusia |
| `RSK-03` | Ketidaksesuaian pencatatan stok saat perpindahan barang | Tinggi | Rendah | Laksanakan *stock opname* penuh sebelum dan sesudah pemindahan dengan verifikasi auditor internal | Kepala Operasional Gudang |
```

### 3.3 Contoh Tabel Rencana Tindak Lanjut

```markdown
## Rencana Tindak Lanjut Pelaksanaan

| Prioritas | Langkah | Penanggung Jawab | Target Waktu | Indikator Keberhasilan |
| :---: | :--- | :--- | :---: | :--- |
| **Tinggi** | Finalisasi kontrak sewa Gudang Regional Sidoarjo | Divisi Hukum dan Umum | 30 November 2026 | Perjanjian sewa ditandatangani kedua pihak |
| **Tinggi** | Penyusunan SOP serah terima dan pencatatan stok gabungan | Divisi Operasional Logistik | 15 Desember 2026 | Dokumen SOP disahkan dan disosialisasikan ke 6 cabang |
| **Sedang** | Uji coba pengiriman terpadu rute prioritas selama 2 pekan | Kepala Cabang Wilayah Timur | 15 Januari 2027 | Tingkat ketepatan waktu kirim mencapai minimal 95% |
```

---

## 4. Kasus Tepi dan Batas Pemilihan Visual

1. **Data pembanding tidak lengkap.** Apabila satu alternatif belum memiliki data biaya atau metrik historis, isi sel terkait dengan `Belum tersedia` lalu jelaskan penyebab dan rencana perolehannya pada catatan **Batasan Data**.
2. **Rekomendasi bersyarat.** Apabila rekomendasi hanya layak dijalankan jika suatu syarat terpenuhi (misalnya persetujuan anggaran atau terbitnya izin daerah), nyatakan syarat aktivasi dan tanggal peninjauan ulang secara eksplisit di bawah tabel rencana tindak lanjut.
3. **Batas pemilihan tabel, Mermaid inline, dan `gada-diagram`.**
   * Gunakan **tabel Markdown** untuk angka eksak, perbandingan multi-parameter, daftar risiko, dan jadwal tanggung jawab.
   * Gunakan **Mermaid inline** (`xychart-beta` untuk tren angka, `pie` untuk proporsi, `timeline` untuk tonggak waktu, atau `quadrantChart` tanpa tanda kurung `()` pada label untuk pemetaan prioritas) pada laporan web/GitHub ketika visualisasi pola mempercepat pemahaman dibanding deretan angka.
   * Alihkan ke **`gada-diagram`** apabila laporan diekspor ke format cetak/PDF/Word yang menuntut palet warna seragam, pemeriksaan *lint*, dan kualitas vektor `image.svg`.

---

## 5. Daftar Periksa Profil Laporan

- [ ] Varian laporan (*Executive Brief* atau Kajian Lengkap) konsisten dengan panjang dan struktur babnya.
- [ ] Kalimat pertama Ringkasan Eksekutif menerapkan *BLUF* dengan langsung menyatakan kesimpulan atau rekomendasi utama beserta dampaknya.
- [ ] Judul subbab bagian temuan berbasis temuan (*insight-led headings*), bukan label generik tanpa isi.
- [ ] Setiap angka, persentase, dan perbandingan mencantumkan nilai/pembanding, periode waktu, serta sumber data eksplisit, disertai catatan **Batasan Data** bila ada keterbatasan.
- [ ] Opsi dibandingkan secara objektif lengkap dengan tabel risiko-mitigasi dan rencana tindak lanjut berpenanggung jawab.
- [ ] Pemilihan tabel, Mermaid inline, atau `gada-diagram` sesuai dengan sifat data dan media keluaran laporan.
