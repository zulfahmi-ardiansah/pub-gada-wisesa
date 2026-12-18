# Diagram Mermaid Lainnya (Ekosistem Terbuka)

Seluruh jenis diagram Mermaid di luar *flowchart*, arsitektur integrasi, dan *sequence diagram* dirender melalui pasangan *file* `annotation.txt` (atau `.mmd`) dan `image.svg` yang sama, maupun ditulis *inline* pada mode ringan, dengan palet warna seragam dari `render.js`.

Anda **tidak dibatasi hanya pada daftar contoh bawaan**. Pilih tipe diagram Mermaid mana pun yang didukung `@mermaid-js/mermaid-cli` apabila tipe tersebut paling tepat secara semantik dan paling mudah dipahami pembaca, sementara proses bisnis lintas peran tetap memakai BPMN, cakupan fungsi terhadap batas sistem memakai *use case*, dan interaksi antarmuka kronologis memakai *sequence diagram*.

---

## 1. Kebutuhan Header ELK

Diagram bertipe graf wajib diawali header ELK agar tata letak node simetris:

```text
---
config:
  layout: elk
---
stateDiagram-v2
```

| Kegunaan | Kata Kunci Mermaid | Header ELK |
| :--- | :--- | :---: |
| Siklus hidup status | `stateDiagram-v2` | Wajib |
| Model objek atau kelas | `classDiagram` | Wajib |
| Model relasi data | `erDiagram` | Wajib |
| Peta topik atau hierarki | `mindmap` | Tidak (tata letak tetap) |
| Lini masa atau jadwal | `timeline`, `gantt` | Tidak |
| Proporsi bagian | `pie` | Tidak |
| Grafik nilai per kategori | `xychart-beta` | Tidak |
| Matriks kuadran 2x2 | `quadrantChart` | Tidak |
| Tipe Mermaid khusus lainnya (perjalanan pengguna, aliran kuantitas, tata blok, papan kerja, cabang Git, dll.) | `journey`, `sankey-beta`, `block-beta`, `architecture-beta`, `kanban`, `gitGraph`, dll. | Tidak |

Jangan menuliskan `classDef`, `class` (kecuali sintaksis deklarasi kelas pada `classDiagram`), `style`, atau `%%{init}%%` di dalam sumber; warna dan huruf dikendalikan oleh renderer agar seluruh diagram seragam.

---

## 2. Pewarnaan Otomatis Renderer

| Jenis Diagram | Warna yang Diterapkan `render.js` |
| :--- | :--- |
| *State* (`stateDiagram-v2`) | Status berwarna biru `#BBDEFB` / `#0D4372`; penanda mulai dan akhir biru tua `#0D4372` |
| *Class* (`classDiagram`) | Kotak kelas biru; label relasi berlatar putih |
| ER (`erDiagram`) | Kepala entitas biru; baris atribut berselang putih dan biru muda `#E3F2FD`; label relasi berlatar putih |
| Kategori (*mindmap*, *timeline*, *pie*, *xychart*, *journey*, *gitGraph*) | Urutan seri palet: biru, hijau, oranye, merah, ungu, lalu abu-abu sesuai palet di [SKILL.md](../SKILL.md#6-palet-warna-seragam) |
| Matriks kuadran (`quadrantChart`) | Latar lembut serasi palet (hijau muda Q1, biru muda Q2, abu-abu muda Q3, oranye muda Q4) dengan titik biru tua `#0D4372` |
| Jadwal (`gantt`) | Tugas normal biru, tugas aktif hijau, tugas selesai abu-abu, dan jalur kritis merah |

---

## 3. Kaidah Khusus per Tipe Diagram

1. **Diagram *state*.** Mulai dari [state.txt](../examples/state.txt). Tulis setiap status sama persis seperti yang tampil di sistem. Untuk status lebih dari satu kata, gunakan pengenal singkat lalu deklarasikan labelnya pada baris terpisah (`MenungguPersetujuan: Menunggu Persetujuan`). Label transisi menyatakan aksi atau keputusan (`Pengajuan`, `Setuju`, `Revisi`, `Tolak`). Awali alur dari `[*]` dan tutup setiap status final ke `[*]`.
2. **Diagram *class* dan ER.** Gambar hanya entitas, atribut, dan relasi yang benar-benar ada pada sumber atau skema kode. Jangan mengarang kolom, kunci, maupun kardinalitas. Label relasi ER ditulis dengan kata kerja Bahasa Indonesia (`memiliki`, `mencatat`, `ditagihkan`).
3. **Diagram berkategori.** Batasi jumlah kategori hingga enam item agar setiap kategori mendapat warna seri yang berbeda (kategori ketujuh akan mengulang warna biru). Urutkan kategori sesuai urutan pembahasan pada teks.
4. **Matriks kuadran (`quadrantChart`).** Batasi label `quadrant-1` hingga `quadrant-4` maksimal **2 hingga 3 kata (maksimal 22 karakter)** dan tanpa tanda kurung `()` karena Mermaid `quadrantChart` tidak melakukan *word-wrap*; label panjang akan bertumpuk dan terpotong keluar kotak (diperiksa otomatis oleh `LINT`).
5. **Tipe Mermaid lainnya (`gantt`, `journey`, `sankey-beta`, `block-beta`, `kanban`, dll.).** Jaga kepadatan elemen tetap wajar (umumnya maksimal 5 hingga 8 kelompok utama), tulis label dalam Bahasa Indonesia yang ringkas dan jelas sesuai `gada-wisesa`, serta selalu verifikasi hasil render PNG karena tiap tipe diagram eksperimental (`-beta`) memiliki aturan ruang label yang berbeda.

---

## 4. Daftar Periksa Visual

Periksa setiap PNG *preview* untuk memastikan kondisi berikut:

1. Warna berasal dari palet seragam, bukan warna ungu atau kuning bawaan Mermaid.
2. Seluruh label terbaca utuh di dalam bentuknya tanpa terpotong.
3. Pada diagram bertata letak ELK, tidak ada node yang bertumpuk maupun panah yang menembus kotak node.
