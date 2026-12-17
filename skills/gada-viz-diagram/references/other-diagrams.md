# Diagram Mermaid Lainnya

Jenis diagram Mermaid lain dirender melalui pasangan *file* `annotation.txt` dan `image.svg` yang sama (atau ditulis inline pada mode ringan), dengan palet warna seragam dari `render.js`. Gunakan tipe diagram yang paling sesuai dengan struktur datanya, sementara proses bisnis lintas peran tetap memakai BPMN, daftar fungsi objek memakai *use case*, dan interaksi antarmuka memakai *sequence diagram*.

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

Jangan menuliskan `classDef`, `class` (kecuali sintaksis deklarasi kelas pada `classDiagram`), `style`, atau `%%{init}%%` di dalam sumber; warna dan huruf dikendalikan oleh renderer agar seluruh diagram seragam.

---

## 2. Pewarnaan Otomatis Renderer

| Jenis Diagram | Warna yang Diterapkan `render.js` |
| :--- | :--- |
| *State* (`stateDiagram-v2`) | Status berwarna biru `#BBDEFB` / `#0D4372`; penanda mulai dan akhir biru tua `#0D4372` |
| *Class* (`classDiagram`) | Kotak kelas biru; label relasi berlatar putih |
| ER (`erDiagram`) | Kepala entitas biru; baris atribut berselang putih dan biru muda `#E3F2FD`; label relasi berlatar putih |
| Kategori (*mindmap*, *timeline*, *pie*, *xychart*) | Urutan seri palet: biru, hijau, oranye, merah, ungu, lalu abu-abu sesuai palet di [SKILL.md](../SKILL.md#6-palet-warna-seragam) |

---

## 3. Kaidah Khusus per Tipe Diagram

1. **Diagram *state*.** Mulai dari [state.txt](../examples/state.txt). Tulis setiap status sama persis seperti yang tampil di sistem. Untuk status lebih dari satu kata, gunakan pengenal singkat lalu deklarasikan labelnya pada baris terpisah (`MenungguPersetujuan: Menunggu Persetujuan`). Label transisi menyatakan aksi atau keputusan (`Pengajuan`, `Setuju`, `Revisi`, `Tolak`). Awali alur dari `[*]` dan tutup setiap status final ke `[*]`.
2. **Diagram *class* dan ER.** Gambar hanya entitas, atribut, dan relasi yang benar-benar ada pada sumber atau skema kode. Jangan mengarang kolom, kunci, maupun kardinalitas. Label relasi ER ditulis dengan kata kerja Bahasa Indonesia (`memiliki`, `mencatat`, `ditagihkan`).
3. **Diagram berkategori.** Batasi jumlah kategori hingga enam item agar setiap kategori mendapat warna seri yang berbeda (kategori ketujuh akan mengulang warna biru). Urutkan kategori sesuai urutan pembahasan pada teks.
4. **Matriks kuadran (`quadrantChart`).** Batasi label `quadrant-1` hingga `quadrant-4` maksimal **2 hingga 3 kata (maksimal 22 karakter)** dan tanpa tanda kurung `()` karena Mermaid `quadrantChart` tidak melakukan *word-wrap*; label panjang akan bertumpuk dan terpotong keluar kotak (diperiksa otomatis oleh `LINT`).

---

## 4. Daftar Periksa Visual

Periksa setiap PNG *preview* untuk memastikan kondisi berikut:

1. Warna berasal dari palet seragam, bukan warna ungu atau kuning bawaan Mermaid.
2. Seluruh label terbaca utuh di dalam bentuknya tanpa terpotong.
3. Pada diagram bertata letak ELK, tidak ada node yang bertumpuk maupun panah yang menembus kotak node.
