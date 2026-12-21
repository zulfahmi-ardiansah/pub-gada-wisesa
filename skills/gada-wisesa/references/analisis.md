# Tujuan 2: Analisis dan Keputusan (*Minto Pyramid & BLUF*)

Gunakan panduan ini bersama [SKILL.md](../SKILL.md) saat dokumen bertujuan membantu pembaca memahami temuan data, menimbang beberapa alternatif secara objektif, dan mengambil keputusan. Pertanyaan utama yang dijawab dokumen ini adalah **"Apa temuannya, apa opsinya, dan pilihan mana yang paling tepat?"**.

Pendekatan ini mengadopsi **Piramida Minto** dan prinsip ***Bottom Line Up Front* (BLUF)** sehingga pengambil keputusan langsung menangkap kesimpulan dan rekomendasi sebelum menyelami data pendukungnya.

> [!NOTE]
> ***Workflow* Lapis 2:** Apabila Anda menyusun **laporan hasil eksekusi pengujian QA per *test case* (`UI`/`FT`/`E2E`)**, gunakan skill mandiri **`gada-doc-test-report`**.

---

## 1. Pola Berpikir Inti

1. **Kesimpulan di depan, bukti di bawahnya (BLUF).** Jangan menyembunyikan kesimpulan di halaman terakhir seperti cerita misteri. Buka dengan temuan paling menentukan dan rekomendasi utama, lalu susun argumen serta data pendukung secara runtut di bawahnya.
2. **Pisahkan fakta, interpretasi, dan rekomendasi.** Pembaca harus bisa membedakan dengan cepat mana data observasi atau hasil uji nyata, mana kesimpulan analisis, dan mana saran tindakan.
3. **Evaluasi opsi secara adil pada kriteria yang sama.** Ketika membandingkan beberapa alternatif (kebijakan, metode, pemasok, lokasi, maupun teknologi), bedah setiap opsi dengan tolok ukur yang setara agar rekomendasi terlihat objektif, bukan pembenaran sepihak.
4. **Terbuka terhadap asumsi dan keterbatasan data.** Cantumkan sumber, periode, dan jumlah sampel untuk setiap angka. Jika perhitungan merupakan taksiran awal, tunjukkan basis asumsinya dan sertakan ruang aman (*buffer*) atau rentang skenario bila relevan.

---

## 2. Prinsip yang Dijaga dan Hal yang Dihindari

* **Sajikan Ringkasan Eksekutif dalam *bullet point* yang mengalir utuh.** Sedapat mungkin gunakan *bullet point* (`*`) agar pimpinan mudah memindai inti kajian, tetapi jaga gaya kalimatnya tetap mengalir seperti narasi. Setiap butir berisi satu paragraf ringkas (2 hingga 3 kalimat) yang saling menyambung dari satu poin ke poin berikutnya (kondisi pemicu → pilihan rekomendasi dan dampaknya → alasan alternatif lain tidak dipilih → keputusan atau langkah lanjut yang diminta), bukan potongan kalimat terpisah yang berdiri sendiri.
* **Jaga judul subbab tetap ringkas, letakkan temuan utama di kalimat pembuka.** Tulis heading `##` secara ringkas (2 hingga 6 kata, misalnya `## Evaluasi Tiga Opsi` atau `## Simulasi Biaya Tahunan`), lalu langsung nyatakan kesimpulan atau temuan pokok bagian tersebut pada kalimat pertama di bawah heading.
* **Hindari bias sebelum data dipaparkan.** Jelaskan kelebihan sekaligus keterbatasan setiap opsi secara konkret, termasuk opsi yang akhirnya direkomendasikan. Saat membedah tiap opsi secara rinci di bawah subjudul `###`, pisahkan sisi positif dan negatifnya memakai subjudul eksplisit (`#### Kelebihan` dan `#### Kekurangan`) disertai poin substantif agar pembaca mudah memindai dan membandingkan.
* **Arahkan risiko pada kendali nyata.** Saat memetakan risiko dan mitigasi, fokus pada langkah pengendalian yang benar-benar berada dalam wewenang tim atau organisasi.
* **Pilih media penyajian data yang tepat.** Gunakan tabel untuk perbandingan multi-parameter yang presisi; gunakan diagram (`quadrantChart`, `xychart-beta`, `pie`, `flowchart` via Mermaid *inline* atau `gada-viz-diagram`) hanya ketika visual memperjelas pola lebih cepat daripada tabel.

---

## 3. Saran Struktur Awal (Pilih Variasi yang Paling Cocok)

### Variasi A: *Executive Brief* atau Memo Keputusan Singkat

Cocok untuk dokumen 1 hingga 2 halaman bagi pimpinan atau pemangku kepentingan yang sibuk.

1. **Ringkasan Keputusan.** Satu paragraf atau tiga poin padat berisi inti masalah, rekomendasi utama, dan dampak terukur.
2. **Data Kunci dan Pertimbangan.** Ringkasan bukti utama atau tabel perbandingan singkat (2 hingga 3 opsi).
3. **Risiko Utama dan Tindak Lanjut.** Risiko paling kritis, mitigasinya, serta keputusan atau persetujuan yang diminta.

### Variasi B: Kajian Evaluasi dan Perbandingan Opsi

Cocok untuk studi kelayakan, evaluasi metode/vendor, analisis biaya, atau kajian strategi.

1. **Ringkasan Eksekutif.** Inti temuan, pendekatan terpilih, dan angka target/parameter utama.
2. **Konteks dan Pertanyaan Kajian.** Situasi awal, kriteria penilaian, dan batasan ruang lingkup.
3. **Bedah Tiap Opsi dan Perbandingan Komparatif.** Uraian objektif tiap kandidat diikuti satu tabel matriks perbandingan.
4. **Estimasi Sumber Daya, Biaya, atau Dampak.** Skenario perhitungan beserta asumsi dan *buffer* (bila relevan).
5. **Risiko, Mitigasi, dan Rekomendasi.** Langkah pengendalian risiko diikuti rekomendasi prioritas dan tahap eksekusi awal.

### Variasi C: Laporan Pengujian, Audit, atau Investigasi Masalah

Cocok untuk laporan eksperimen, evaluasi program, kajian insiden, atau analisis akar masalah.

1. **Ringkasan Temuan.** Gambaran hasil utama dan tingkat keparahan atau keberhasilan.
2. **Metodologi dan Ruang Lingkup.** Objek yang diuji, periode, sampel, dan batasan data.
3. **Temuan Empiris dan Akar Masalah.** Bukti terukur yang dikelompokkan per isu utama.
4. **Rekomendasi Perbaikan.** Daftar tindakan perbaikan berdasarkan prioritas dan dampaknya.

---

## 4. Contoh Gaya Penyajian (Lintas Domain)

```markdown
## Ringkasan Eksekutif

* Berdasarkan evaluasi 12 angkatan pelatihan pegawai baru sepanjang 2025, peralihan dari kelas tatap muka penuh ke format campuran (*blended learning*) direkomendasikan sebagai standar mulai semester depan. Format ini memangkas biaya penyelenggaraan sebesar 28% per peserta sambil menjaga tingkat kelulusan tetap stabil pada angka 91%.
* Opsi kelas daring penuh memang menawarkan biaya paling rendah, tetapi tingkat kelulusannya turun ke 78% karena minimnya praktik lapangan. Di sisi lain, mempertahankan kelas tatap muka penuh terus membebani anggaran perjalanan dan logistik di cabang daerah.
* Atas dasar pertimbangan tersebut, manajemen disarankan menyetujui uji coba format campuran pada dua angkatan awal di unit operasional sebelum diterapkan menyeluruh pada tahun ajaran berikutnya.

## Perbandingan Tiga Format Pelatihan

Format campuran memberikan keseimbangan terbaik antara efisiensi anggaran dan daya serap materi dibandingkan dua pilihan lainnya.

| Aspek Evaluasi | Kelas Tatap Muka Penuh | Daring Penuh | Format Campuran |
| :--- | :--- | :--- | :--- |
| Biaya per peserta | Rp2.400.000 | Rp950.000 | Rp1.720.000 |
| Tingkat kelulusan rata-rata | 92% | 78% | 91% |
| Kebutuhan ruang dan logistik | Tinggi | Nihil | Sedang |
| Keterbatasan utama | Sulit menjangkau cabang daerah | Interaksi praktik lapangan rendah | Memerlukan penjadwalan dua sesi |

Estimasi biaya di atas memakai tarif operasional 2025 dengan ukuran kelas 25 peserta. Untuk perencanaan anggaran tahun berikutnya, disarankan menambahkan cadangan anggaran (*buffer*) 15% guna mengantisipasi penyesuaian biaya transportasi narasumber.
```

---

## 5. Daftar Periksa Singkat

- [ ] Kesimpulan dan rekomendasi utama langsung tampak pada bagian paling awal (BLUF).
- [ ] Seluruh alternatif dinilai dengan kriteria yang konsisten, mencantumkan kelebihan sekaligus keterbatasannya.
- [ ] Sumber data, periode, dan asumsi estimasi dinyatakan secara terbuka tanpa angka karangan.
- [ ] Rekomendasi dapat langsung ditindaklanjuti menjadi keputusan atau langkah eksekusi.
