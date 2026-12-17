---
name: gada-annotate
description: >-
  Membuat anotasi tangkapan layar (screenshot) menjadi gambar SVG vektor deterministik dengan kotak sorotan
  (bounding box), badge kode bernomor (A1, B2), pemotongan tepi (crop), dan overlay sanitasi data menggunakan
  scripts/annotate.mjs tanpa dependensi npm eksternal. Gunakan saat menandai bagian UI untuk panduan pengguna
  (user manual), SOP, dokumentasi fitur, laporan, atau kebutuhan callout gambar mandiri.
---

# Gada Annotate: Anotasi Tangkapan Layar ke SVG Deterministik

Skill **`gada-annotate`** membakukan pembuatan tangkapan layar (*screenshot*) beranotasi vektor yang tajam, deterministik, dan dapat direproduksi ulang dari manifes JSON. Skrip `scripts/annotate.mjs` berjalan langsung di Node.js tanpa dependensi npm eksternal. Apabila anotasi digunakan di dalam panduan pengguna, padukan skill ini dengan **`gada-wisesa`** (profil [user-manual.md](../gada-wisesa/references/user-manual.md)).

---

## 1. Struktur Direktori Aset (*Single Source of Truth*)

Di samping dokumen Markdown yang menautkan gambar (atau pada folder kerja anotasi), simpan aset pada tiga direktori terpisah agar sumber asli tidak pernah tertimpa:

| Direktori | Peran dan Isi |
| :--- | :--- |
| `material/` | Berkas PNG tangkapan layar asli yang tidak pernah dimodifikasi. |
| `annotation/` | Berkas manifes JSON yang mendefinisikan koordinat target, posisi *badge*, *crop*, dan *overlay*. Tidak berisi gambar hasil render. |
| `image/` | Berkas SVG mandiri beresolusi asli yang ditautkan oleh dokumen Markdown. |

Pastikan folder keluaran (`image/` atau folder pratinjau) sudah ada sebelum menjalankan renderer karena skrip tidak membuat direktori baru secara diam-diam.

---

## 2. Konvensi Penamaan dan Spesifikasi Masukan

1. **Nama berkas sepasang.** Gunakan pola `<aksi>-<urutan>-<deskripsi>` yang sama pada berkas JSON dan SVG keluarannya (contoh: `overview-1-list.json` dengan `overview-1-list.svg`, `add-1-form.json` dengan `add-1-form.svg`, `confirm-1-dialog.json` dengan `confirm-1-dialog.svg`).
2. **Urutan naratif.** Mulai `<urutan>` dari `1` di dalam setiap aksi sesuai alur baca dokumen.
3. **Jalur relatif.** Tulis `source` dan `output` di dalam JSON secara relatif terhadap lokasi berkas manifes (`../material/...` dan `../image/...`).
4. **Format gambar masukan.** Berkas masukan wajib berupa PNG 8-bit RGB atau RGBA non-interlaced.

---

## 3. Skema Manifes JSON, Penomoran *Badge*, dan *Overlay*

### 3.1 Aturan Penomoran dan Koordinat Target

* **Kode huruf per kelompok tugas.** Berikan satu huruf kapital berurutan untuk setiap tugas atau bagian utama (`A`, `B`, `C`, dan seterusnya). Lewati huruf `I` dan `O` agar tidak tertukar dengan angka `1` dan `0`.
* **Penomoran berlanjut dalam satu tugas.** Lanjutkan nomor *badge* melintasi seluruh gambar dalam tugas yang sama (contoh: Tugas A memakai `A1` dan `A2` pada gambar pertama, lalu `A3` dan `A4` pada gambar kedua; Tugas B dimulai lagi dari `B1`).
* **Pengenal internal dan label tampilan.** Properti `number` menyimpan bilangan bulat unik internal (`1` hingga `999`, boleh dimulai ulang per manifes), sedangkan `label` menyimpan kode huruf-angka yang tampil pada SVG (`A1`, `B2`). Output PNG hanya mendukung nomor tanpa `label` berhuruf.
* **Penentuan kotak target.** Arahkan `target` tepat pada kotak input, tombol, atau elemen kontrolnya, bukan pada label teks di luar kotak. Renderer menambahkan padding 4 px dan garis tepi 3 px (`#ffb406` pada SVG, `#0077CC` pada PNG).
* **Penempatan *badge*.** Lingkaran *badge* berjari-jari 21 px (diameter 42 px) memakai huruf 26 px untuk kode hingga dua karakter dan 20 px untuk tiga karakter atau lebih. Letakkan titik pusat `badge` berdekatan dengan tepi target tanpa menutupi label kontrol atau tepi gambar (minimal berjarak 22 px dari tepi).
* **Penanda tanpa kotak sorotan.** Tambahkan `"badgeOnly": true` pada objek *mark* apabila target hanya memerlukan lingkaran *badge* tanpa kotak sorotan.

### 3.2 Pemotongan Tepi (*Crop*) dan Sanitasi (*Overlay*)

* **Pemotongan bawaan.** Pada keluaran SVG, renderer secara bawaan memotong 2 px dari sisi kiri dan atas serta menerapkan sudut membulat 10 px. Apabila tangkapan layar masih membawa bingkai peramban atau margin luar yang tidak diinginkan, tambahkan objek `"crop": { "left": 2, "top": 2, "right": 10, "bottom": 10 }` secukupnya tanpa memotong kontrol maupun *badge*.
* **Sanitasi data sensitif (*overlay*).** Apabila pengguna meminta penyamaran atau perbaikan data contoh pada tangkapan layar, biarkan berkas di `material/` tetap utuh dan deklarasikan bentuk penutup vektor pada array `overlays` (`kind`: `rect`, `line`, atau `text`). *Overlay* dirender sebelum kotak sorotan dan *badge*, serta wajib dilaporkan pada catatan serah terima.

### 3.3 Contoh Manifes JSON

```json
{
  "source": "../material/form-tambah.png",
  "output": "../image/add-2-form.svg",
  "crop": { "left": 2, "top": 2, "right": 0, "bottom": 0 },
  "marks": [
    {
      "number": 1,
      "label": "B1",
      "target": { "x": 360, "y": 448, "width": 1504, "height": 53 },
      "badge": { "x": 344, "y": 431 }
    }
  ]
}
```

---

## 4. Alur Kerja Eksekusi dan Verifikasi

1. **Inspeksi PNG pada resolusi asli.** Baca ukuran piksel gambar asli di `material/` dan petakan koordinat tepat setiap elemen kontrol yang akan ditandai.
2. **Tulis berkas manifes JSON.** Simpan di `annotation/<aksi>-<urutan>-<deskripsi>.json`.
3. **Render pratinjau.** Jalankan mode pratinjau agar berkas produksi belum tertimpa:

   ```bash
   node <skill-dir>/scripts/annotate.mjs --preview <manifes.json> <folder-pratinjau>/<nama>.svg
   ```

4. **Periksa visual pada resolusi penuh.** Buka SVG pratinjau dan pastikan seluruh kotak sorotan sejajar dengan elemen kontrol, padding seimbang (4 px), *badge* terbaca jelas dan tidak menutupi teks penting, serta *crop* maupun *overlay* bersih. Ulangi langkah 2 hingga 4 bila ada pergeseran koordinat.
5. **Render berkas produksi.** Jalankan perintah produksi:

   ```bash
   node <skill-dir>/scripts/annotate.mjs <manifes.json>
   ```

6. **Jalankan uji regresi bila skrip diubah.** Jika Anda memodifikasi `scripts/annotate.mjs`, pastikan seluruh pengujian lulus:

   ```bash
   node --test <skill-dir>/scripts/annotate.test.mjs
   ```

---

## 5. Daftar Periksa Penyelesaian

Pekerjaan dinyatakan selesai apabila seluruh kriteria berikut terpenuhi:

- [ ] Seluruh SVG hasil render telah dibuka dan diperiksa pada resolusi asli (kotak sorotan tepat sasaran, *badge* terbaca jelas dan tidak menutupi label kontrol).
- [ ] Dimensi SVG sesuai ukuran PNG asli dikurangi konfigurasi `crop`.
- [ ] Berkas PNG asli di `material/` tidak berubah, `annotation/` hanya berisi `.json`, dan seluruh tautan gambar pada dokumen menunjuk ke berkas valid di `image/`.
- [ ] Setiap kode *badge* pada SVG selaras dengan kode yang disebut di dalam teks dan tabel dokumen terkait.
- [ ] Setiap penggunaan `overlays` untuk sanitasi data dicatat secara transparan pada ringkasan pekerjaan.
