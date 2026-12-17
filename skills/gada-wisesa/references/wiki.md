# Profil Dokumen: Wiki dan Basis Pengetahuan (*Knowledge Base*)

Gunakan profil ini bersama [SKILL.md](../SKILL.md) saat menyusun artikel ensiklopedis, kebijakan internal organisasi, konsep domain, katalog layanan, atau basis pengetahuan yang dibaca lintas unit sekaligus diindeks oleh mesin pencari dan sistem AI/RAG.

| Apabila Dokumen Lebih Dominan Berisi | Alihkan ke Profil |
| :--- | :--- |
| Langkah operasional klik antarmuka aplikasi berbasis *screenshot* | [user-manual.md](user-manual.md) |
| Alur kerja lintas peran yang memiliki pemicu, *SLA*, dan eskalasi | [sop.md](sop.md) |
| Kajian analisis, perbandingan opsi keputusan, atau laporan evaluasi berkala | [laporan.md](laporan.md) |
| Kontrak antarmuka perangkat lunak, arsitektur sistem, RFC, atau ADR | [spesifikasi-teknis.md](spesifikasi-teknis.md) |

---

## 1. Prinsip Bukti dan Anti-Halusinasi Tautan

1. **Verifikasi seluruh tautan dan rujukan.** Tautkan halaman wiki, nomor peraturan, atau berkas lampiran hanya apabila keberadaannya terverifikasi di folder kerja atau repositori. Apabila halaman tujuan belum dibuat, sebutkan topiknya sebagai teks biasa disertai catatan bahwa halaman rujukan belum tersedia, bukan mengarang tautan mati.
2. **Batasi klaim kebijakan pada sumber resmi.** Cantumkan nomor surat keputusan, masa retensi, batas kewenangan, atau pengecualian kebijakan hanya dari dokumen sumber yang sah. Apabila suatu ketentuan masih dalam tahap penyusunan, tandai statusnya secara terbuka sebagai menunggu penetapan pemilik materi.
3. **Jaga kebaruan informasi melalui kepemilikan.** Setiap halaman wiki wajib menyatakan pemilik materi dan tanggal tinjau terakhir agar pembaca dapat menilai kesegaran informasi tanpa menebak apakah kebijakan masih berlaku.

---

## 2. Metadata Kesegaran, Pola Halaman, dan Keterbacaan AI/RAG

### 2.1 Blok Metadata Kesegaran dan Kepemilikan

Letakkan tabel metadata empat baris (`Pemilik Materi`, `Status`, `Terakhir Ditinjau`, `Ruang Lingkup`) tepat di bawah judul utama (`#`) sebelum paragraf pembuka. Gunakan nilai `Status` baku berikut secara konsisten:

| Nilai `Status` | Makna Operasional |
| :---: | :--- |
| `Aktif` | Berlaku resmi sebagai rujukan utama dan telah ditinjau pemilik materi. |
| `Draf` | Masih dalam tahap penyusunan awal dan belum sah dijadikan acuan operasional. |
| `Dalam Tinjauan` | Substansi selesai disusun dan sedang menunggu persetujuan pemilik materi. |
| `Kedaluwarsa` | Tidak lagi berlaku; wajib disertai peringatan pengganti di bagian atas halaman. |

### 2.2 Pembedaan Pola Halaman dan Kriteria Pecah Halaman

Pilih salah satu dari dua pola struktur sesuai tujuan artikel:

| Pola Halaman | Struktur Bagian Utama | Kapan Digunakan |
| :--- | :--- | :--- |
| **Konsep atau Kebijakan** | Definisi, landasan aturan, mekanisme pokok, pengecualian, dan rujukan terkait | Menjelaskan aturan organisasi, prinsip kerja, atau konsep domain lintas unit |
| **Referensi atau Katalog** | Ringkasan cakupan, tabel indeks entitas dengan atribut seragam, dan catatan pemeliharaan | Mendata daftar kode, katalog layanan, klasifikasi arsip, atau direktori penanggung jawab |

Pecah suatu topik menjadi halaman tersendiri apabila topik tersebut memiliki pemilik materi terpisah, jadwal peninjauan berbeda, atau dirujuk oleh lebih dari dua halaman lain. Gunakan tautan relatif antarhalaman alih-alih menyalin ulang uraian panjang yang berisiko tidak sinkron saat diperbarui.

### 2.3 Aturan Keterbacaan Manusia dan AI/RAG

1. **Paragraf pembuka tiga unsur.** Tepat di bawah tabel metadata, susun satu paragraf padat berdurasi dua hingga empat kalimat yang memuat tiga unsur wajib: definisi identitas subjek, fungsi atau tujuan utamanya, serta batas ruang lingkup penerapannya.
2. **Heading berentitas dan berurutan.** Susun hierarki heading berurutan (`#` ke `##` ke `###`) tanpa melompati level. Hindari heading generik tanpa subjek seperti `## Gambaran Umum`, `## Detail`, atau `## Lain-lain`; tulis judul deskriptif yang langsung menyebut subjeknya (contoh: `## Klasifikasi dan Masa Simpan Arsip Kepegawaian`).
3. **Kemandirian kalimat pertama tiap subbab.** Pada kalimat pertama setiap subbab baru, sebutkan kembali nama subjek atau entitas secara eksplisit. Hindari kata ganti samar seperti *"hal tersebut"*, *"kebijakan ini"*, atau *"ketentuan di atas"* di awal subbab agar setiap potongan teks (*chunk*) tetap utuh saat diambil terpisah oleh sistem RAG.

---

## 3. Templat dan Contoh Markdown Siap Pakai

### 3.1 Contoh Pembuka Halaman Konsep atau Kebijakan

```markdown
# Kebijakan Retensi Arsip Kepegawaian

| Atribut | Keterangan |
| :--- | :--- |
| **Pemilik Materi** | Divisi Pengelolaan Sumber Daya Manusia |
| **Status** | Aktif |
| **Terakhir Ditinjau** | 15 Januari 2026 |
| **Ruang Lingkup** | Seluruh berkas kepegawaian pegawai tetap, kontrak, dan magang di kantor pusat maupun cabang |

Kebijakan Retensi Arsip Kepegawaian menetapkan masa simpan wajib, media penyimpanan, serta tata cara pemusnahan berkas administrasi pegawai. Kebijakan ini menjamin ketersediaan bukti ketenagakerjaan bagi audit kepatuhan sekaligus mencegah penumpukan arsip yang tidak lagi bernilai guna. Ruang lingkup kebijakan mencakup seluruh berkas fisik maupun digital yang dikelola Divisi Pengelolaan Sumber Daya Manusia, di luar berkas perkara litigasi yang mengikuti [Kebijakan Arsip Hukum](arsip-hukum.md).
```

### 3.2 Contoh Subbab Berentitas, Tabel Klasifikasi, dan *Callout* Terukur

```markdown
## Klasifikasi dan Masa Simpan Arsip Kepegawaian

Klasifikasi Arsip Kepegawaian membagi dokumen berdasarkan tingkat kepentingan hukum dan jangka waktu kewajiban penyimpanan setelah berakhirnya hubungan kerja. Setiap unit pengelola wajib mencatat tanggal mulai retensi pada daftar inventaris arsip cabang.

| Kode Kategori | Jenis Arsip | Masa Simpan Aktif | Masa Simpan Inaktif | Tindakan Akhir |
| :---: | :--- | :---: | :---: | :--- |
| `KP-01` | Perjanjian kerja dan adendum kontrak | Selama masa kerja | 5 tahun | Pemusnahan tercatat |
| `KP-02` | Bukti potong pajak dan daftar gaji | 2 tahun | 8 tahun | Pemusnahan tercatat |
| `KP-03` | Surat keputusan pengangkatan dan pensiun | Selama masa kerja | Permanen | Penyerahan ke arsip statis |

> [!IMPORTANT]
> Arsip kepegawaian yang sedang menjadi objek pemeriksaan instansi ketenagakerjaan atau sengketa pengadilan wajib ditangguhkan pemusnahannya (*legal hold*) hingga putusan berkekuatan hukum tetap terbit.
```

---

## 4. Kasus Tepi dan Integrasi Visual

1. **Halaman kedaluwarsa (*deprecated*).** Apabila sebuah halaman tidak lagi berlaku tetapi tautannya masih dirujuk dokumen lama, ubah nilai `Status` menjadi `Kedaluwarsa` dan tempatkan blok `> [!WARNING]` tepat di bawah judul utama yang mencantumkan tanggal penghentian serta tautan ke halaman pengganti.
2. **Halaman hibrida konsep dan langkah ringkas.** Pisahkan bab penjelasan konseptual dari ringkasan alur pelaksanaan. Apabila prosedur melibatkan dua peran atau lebih, cukup rangkum gambaran besarnya lalu arahkan pembaca ke dokumen SOP pada profil [sop.md](sop.md).
3. **Pemilihan visualisasi.** Gunakan blok Mermaid inline (`mindmap` untuk taksonomi topik, atau `flowchart` dengan header ELK untuk hubungan antarunit) pada wiki berbasis web/GitHub. Alihkan pembuatan diagram ke skill **`gada-diagram`** apabila halaman turut diekspor ke dokumen cetak/PDF atau memerlukan diagram BPMN lintas unit.

---

## 5. Daftar Periksa Profil Wiki

- [ ] Tabel metadata memuat lengkap empat atribut (`Pemilik Materi`, `Status`, `Terakhir Ditinjau`, `Ruang Lingkup`) tepat di bawah `#`.
- [ ] Paragraf pembuka memuat tiga unsur wajib: definisi identitas subjek, fungsi utama, dan batas ruang lingkup.
- [ ] Seluruh heading bersifat deskriptif berentitas (nol `Gambaran Umum`, `Detail`, atau `Lain-lain`) dan mengikuti hierarki berurutan tanpa loncatan level.
- [ ] Kalimat pertama setiap subbab baru menyebut subjek secara eksplisit tanpa bergantung pada kata ganti samar.
- [ ] Seluruh tautan relatif, nomor peraturan, dan rujukan antarhalaman terverifikasi tanpa tautan karangan.
- [ ] Blok *callout* (`> [!NOTE]`, `> [!IMPORTANT]`, `> [!WARNING]`) hanya dipakai untuk pengecualian kebijakan, status usang, atau risiko kepatuhan nyata.
