# Tujuan 1: Pengetahuan dan Eksplanasi (*Explanation & Reference*)

Gunakan panduan ini bersama [SKILL.md](../SKILL.md) saat dokumen bertujuan membangun pemahaman pembaca atau menyediakan acuan faktual yang dapat dicari cepat. Pertanyaan utama yang dijawab dokumen ini adalah **"Apa ini, mengapa begini, dan bagaimana cara kerjanya?"**.

Pendekatan ini mengadopsi pemisahan *Explanation* dan *Reference* dari kerangka **Diátaxis** agar artikel konsep tidak bercampur dengan langkah instruksi prosedural maupun narasi persuasif.

> [!NOTE]
> ***Workflow* Lapis 2:** Untuk proyek dokumentasi pengetahuan produk (*product knowledge*) 6 pilar berskala penuh lengkap dengan taksonomi, diagram BPMN/*use case*/*sequence*/integrasi, dan validasi silang, gunakan skill mandiri **`gada-doc-knowledge`**.

---

## 1. Pola Berpikir Inti

Kenali kecenderungan utama halaman yang sedang ditulis sebelum menyusun kerangka:

* **Mode Eksplanasi (*Explanation*).** Berfokus pada pemahaman (*mengapa* dan *bagaimana gambaran besarnya*). Cocok untuk artikel wiki topik, konsep manajemen, teori, latar belakang kebijakan, konsep produk/fitur, atau penjelasan arsitektur. Alurnya mengalir dari gambaran besar menuju bagian-bagian pendukung dan keterkaitannya.
* **Mode Referensi (*Reference*).** Berfokus pada ketepatan fakta untuk dilihat cepat (*apa adanya*). Cocok untuk glosarium, katalog klasifikasi, daftar aturan/parameter, atau ringkasan spesifikasi. Penyajiannya ringkas, konsisten, dan banyak memanfaatkan tabel terstruktur tanpa narasi pengajaran yang bertele-tele.

---

## 2. Prinsip yang Dijaga dan Hal yang Dihindari

1. **Langsung masuk ke definisi atau fungsi subjek.** Kalimat pembuka langsung menerangkan identitas, tujuan, dan ruang lingkup topik tanpa frasa meta seperti *"Artikel ini akan membahas..."*.
2. **Jangan mencampur instruksi klik di tengah penjelasan konsep.** Apabila pembaca juga memerlukan langkah operasional, tautkan ke dokumen panduan terpisah (lihat [panduan.md](panduan.md)) alih-alih menyisipkan langkah panjang di tengah eksplanasi.
3. **Jaga kemandirian tiap subbab.** Beri judul subbab yang deskriptif (hindari label hampa seperti `## Detail` atau `## Lain-lain`) dan sebutkan subjeknya secara jelas di kalimat pertama subbab agar mudah dipindai manusia maupun sistem pencarian/RAG.
4. **Sandingkan uraian dengan ringkasan visual atau tabel.** Ketika menjelaskan beberapa tingkatan, kategori, kuadran, atau lapisan komponen, uraikan tiap bagian secara jernih lalu rangkum dalam tabel perbandingan atau diagram (`mermaid` *inline* maupun `gada-viz-diagram`).
5. **Tautkan hanya ke sumber dan halaman yang benar-benar ada.** Cantumkan sumber dan tahun saat mengutip survei, regulasi, atau teori; jangan membuat *link* ke *file* yang belum tersedia.

---

## 3. Saran Struktur Awal (Pilih Variasi yang Paling Cocok)

Struktur di bawah ini hanyalah titik awal lintas domain yang dapat disederhanakan atau disesuaikan dengan aturan repositori proyek.

### Variasi A: Artikel Konsep, Teori, atau Kerangka Kerja

1. **Judul (`#`) dan Definisi Pembuka.** Identitas konsep, kegunaan utama, dan konteks penerapannya.
2. **Komponen, Dimensi, atau Tingkatan (`##`).** Penjelasan unsur pembentuknya (misalnya evolusi peran, empat kuadran matriks, atau pilar kebijakan) dilengkapi tabel ringkasan dan diagram bila membantu.
3. **Keterkaitan dan Penerapan.** Kapan konsep digunakan, batasannya, dan bagaimana menerapkannya secara umum.

### Variasi B: Referensi, Katalog, atau Pedoman Aturan

1. **Judul (`#`) dan Cakupan Acuan.** Apa yang dicakup daftar referensi ini dan batas berlakunya.
2. **Pengelompokan Entri (`##`).** Daftar klasifikasi, parameter, aturan, atau istilah dalam tabel dengan skema kolom yang seragam dari atas ke bawah.
3. **Catatan Pengecualian dan Rujukan Silang.** Batasan khusus dan tautan ke dokumen terkait.

### Variasi C: Penjelasan Produk, Fitur, atau Arsitektur Sistem

1. **Gambaran Umum dan Nilai.** Tujuan produk/sistem, peran pengguna yang dilayani, dan hasil utamanya.
2. **Alur Besar atau Lapisan Komponen.** Diagram alur/arsitektur diikuti uraian per tahap atau per lapisan (*layer*) beserta tabel peran komponen.
3. **Aspek Pendukung Lintas Bagian.** Keamanan, kepatuhan, kebutuhan data, anomali utama, atau keterkaitan dengan modul lain.

---

## 4. Contoh Gaya Penyajian (Lintas Domain)

```markdown
# Prinsip Pemisahan Tugas dalam Tata Kelola

Pemisahan tugas (*segregation of duties*) merupakan pengendalian internal yang membagi tahapan proses penting kepada lebih dari satu pihak. Mekanisme ini mencegah terjadinya kesalahan yang tidak terdeteksi sekaligus menurunkan risiko penyalahgunaan wewenang dalam operasional organisasi.

## Tiga Fungsi yang Dipisahkan

| Fungsi | Peran Utama | Risiko Jika Digabung |
| :--- | :--- | :--- |
| **Otorisasi** | Menyetujui transaksi atau perubahan kebijakan | Pelaku dapat menyetujui permintaannya sendiri |
| **Pelaksanaan** | Menyimpan aset atau mengeksekusi tindakan operasional | Perubahan tidak sah sulit dicegah sebelum terjadi |
| **Pencatatan dan Rekonsiliasi** | Mencatat bukti transaksi dan memeriksa kecocokan data | Kesalahan atau penyimpangan dapat ditutupi pada catatan |
```

---

## 5. Daftar Periksa Singkat

- [ ] Halaman jelas condong ke eksplanasi atau referensi, tanpa mencampur langkah tutorial panjang di dalamnya.
- [ ] Paragraf pembuka langsung menjelaskan subjek tanpa pembuka meta.
- [ ] Setiap subbab memiliki judul deskriptif dan menyebut subjek secara eksplisit pada kalimat pertamanya.
- [ ] Sumber kutipan, angka, dan *link* antarhalaman seluruhnya terverifikasi.
