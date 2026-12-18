---
name: gada-viz-annotate
description: >-
  Membuat anotasi screenshot menjadi gambar SVG vektor deterministik dengan kotak sorotan
  (bounding box), badge kode bernomor (A1, B2), crop tepi, dan overlay sanitasi data menggunakan
  scripts/annotate.mjs tanpa dependensi npm eksternal. Gunakan saat menandai bagian UI untuk panduan pengguna
  (user manual), dokumentasi fitur, laporan, atau kebutuhan callout gambar mandiri.
---

# Gada Viz Annotate: Anotasi *Screenshot* ke SVG Deterministik

Skill **`gada-viz-annotate`** membakukan pembuatan *screenshot* beranotasi vektor yang tajam, deterministik, dan dapat direproduksi ulang dari manifes JSON. Skrip `scripts/annotate.mjs` berjalan langsung di Node.js tanpa dependensi npm eksternal. Apabila anotasi digunakan di dalam panduan pengguna, padukan skill ini dengan **`gada-doc-manual`** dan **`gada-wisesa`**.

---

## 1. Konfirmasi Penyimpanan Aset dan Struktur Direktori

Sebelum menulis aset ke direktori kerja, **tanyakan terlebih dahulu kepada pengguna** (apabila belum disebutkan dan belum tampak dari struktur folder repositori yang sudah ada) apakah mereka ingin **menyimpan aset sumber lengkap** atau **hanya menyimpan gambar hasil akhirnya saja**:

1. **Mode aset lengkap (*reproducible*, `material/` + `annotation/` + `image/`).** Cocok untuk repositori dokumentasi jangka panjang agar anotasi mudah digeser atau dirender ulang tanpa memetakan koordinat dari awal:

   | Direktori | Peran dan Isi |
   | :--- | :--- |
   | `material/` | *File* PNG *screenshot* asli yang tidak pernah dimodifikasi. |
   | `annotation/` | *File* manifes JSON yang mendefinisikan koordinat target, posisi *badge*, *crop*, dan *overlay*. Tidak berisi gambar hasil render. |
   | `image/` | *File* SVG mandiri beresolusi asli yang ditautkan oleh dokumen Markdown. |

2. **Mode gambar akhir saja (*clean output*, hanya `image/` atau lokasi target).** Cocok ketika pengguna hanya membutuhkan *file* SVG jadi tanpa meninggalkan duplikat PNG mentah maupun manifes JSON di folder proyek. Simpan manifes JSON dan *file* *preview* di folder sementara (*temp/scratch*) selama proses pengerjaan tanpa mengubah PNG asli milik pengguna, hasilkan SVG final ke folder tujuan (`image/` atau jalur yang diminta), lalu hapus *file* kerja sementara setelah verifikasi selesai.

Pastikan folder keluaran (`image/` atau folder *preview*) sudah ada sebelum menjalankan renderer karena skrip tidak membuat direktori baru secara diam-diam.

---

## 2. Konvensi Penamaan dan Spesifikasi Masukan

1. **Nama *file* sepasang.** Gunakan pola `<aksi>-<urutan>-<deskripsi>` yang sama pada *file* JSON dan SVG keluarannya (contoh: `overview-1-list.json` dengan `overview-1-list.svg`, `add-1-form.json` dengan `add-1-form.svg`, `confirm-1-dialog.json` dengan `confirm-1-dialog.svg`).
2. **Urutan naratif.** Mulai `<urutan>` dari `1` di dalam setiap aksi sesuai alur baca dokumen.
3. **Jalur relatif.** Tulis `source` dan `output` di dalam JSON secara relatif terhadap lokasi *file* manifes (contoh pada mode aset lengkap: `../material/...` dan `../image/...`).
4. **Format gambar masukan.** *File* masukan wajib berupa PNG 8-bit RGB atau RGBA non-interlaced.

---

## 3. Skema Manifes JSON, Penomoran *Badge*, dan *Overlay*

### 3.1 Aturan Penomoran dan Koordinat Target

* **Kode huruf per kelompok tugas.** Berikan satu huruf kapital berurutan untuk setiap tugas atau bagian utama (`A`, `B`, `C`, dan seterusnya). Lewati huruf `I` dan `O` agar tidak tertukar dengan angka `1` dan `0`.
* **Penomoran berlanjut dalam satu tugas.** Lanjutkan nomor *badge* melintasi seluruh gambar dalam tugas yang sama (contoh: Tugas A memakai `A1` dan `A2` pada gambar pertama, lalu `A3` dan `A4` pada gambar kedua; Tugas B dimulai lagi dari `B1`).
* **Pengenal internal dan label tampilan.** Properti `number` menyimpan bilangan bulat unik internal (`1` hingga `999`, boleh dimulai ulang per manifes), sedangkan `label` menyimpan kode huruf-angka yang tampil pada SVG (`A1`, `B2`). *Output* PNG hanya mendukung nomor tanpa `label` berhuruf.
* **Penentuan kotak target.** Arahkan `target` tepat pada kotak *input*, tombol, atau elemen kontrolnya, bukan pada label teks di luar kotak. Renderer menambahkan *padding* 4 px dan garis tepi 3 px (`#ffb406` pada SVG, `#0077CC` pada PNG).
* **Penempatan *badge*.** Lingkaran *badge* berjari-jari 21 px (diameter 42 px) memakai huruf 26 px untuk kode hingga dua karakter dan 20 px untuk tiga karakter atau lebih. Letakkan titik pusat `badge` berdekatan dengan tepi target tanpa menutupi label kontrol atau tepi gambar (minimal berjarak 22 px dari tepi).
* **Penanda tanpa kotak sorotan.** Tambahkan `"badgeOnly": true` pada objek *mark* apabila target hanya memerlukan lingkaran *badge* tanpa kotak sorotan.

### 3.2 *Crop* Tepi dan Sanitasi (*Overlay*)

* ***Crop* bawaan.** Pada keluaran SVG, renderer secara bawaan memotong 2 px dari sisi kiri dan atas serta menerapkan sudut membulat 10 px. Apabila *screenshot* masih membawa bingkai peramban atau margin luar yang tidak diinginkan, tambahkan objek `"crop": { "left": 2, "top": 2, "right": 10, "bottom": 10 }` secukupnya tanpa memotong kontrol maupun *badge*.
* **Sanitasi data sensitif (*overlay*).** Apabila pengguna meminta penyamaran atau perbaikan data contoh pada *screenshot*, biarkan *file* di `material/` tetap utuh dan deklarasikan bentuk penutup vektor pada *array* `overlays` (bila hanya merender *overlay* tanpa penanda nomor, isi `"marks": []`). *Overlay* dirender sebelum kotak sorotan dan *badge*, wajib memakai warna hex 6 digit (`#rrggbb`), serta wajib dilaporkan pada catatan serah terima:
  * **`rect`** memuat `x`, `y`, `width`, `height`, serta opsional `radius` (`0` hingga `30`, bawaan `0`) dan `fill` (bawaan `#ffffff`).
  * **`line`** memuat `x`, `y`, `width`, `height`, serta opsional `fill` (bawaan `#d1d5db`).
  * **`text`** memuat `x`, `y` (posisi garis dasar/*baseline* huruf), `text`, serta opsional `fontSize` (`8` hingga `32`, bawaan `14`), `bold` (boolean), dan `fill` (bawaan `#111827`).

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

1. **Konfirmasi penyimpanan aset dan inspeksi PNG.** Pastikan pilihan pengguna (simpan aset lengkap atau gambar akhir saja) sudah jelas, lalu baca ukuran piksel PNG sumber pada resolusi asli dan petakan koordinat tepat setiap elemen kontrol yang akan ditandai.
2. **Tulis *file* manifes JSON.** Simpan di `annotation/<aksi>-<urutan>-<deskripsi>.json` (atau di folder sementara apabila pengguna hanya menginginkan gambar akhir).
3. **Render *preview* PNG.** Jalankan mode *preview* berformat `.png` (atau `.svg` bila dibuka di peramban) agar *file* produksi belum tertimpa dan agen multimodal dapat memeriksa gambar raster secara visual tanpa memuat teks *base64* SVG yang besar ke konteks:

   ```bash
   node <skill-dir>/scripts/annotate.mjs --preview <manifes.json> <folder-preview>/<nama>.png
   ```

4. **Periksa visual pada resolusi penuh.** Buka gambar *preview* (`.png`) dan pastikan seluruh kotak sorotan sejajar dengan elemen kontrol, *padding* seimbang (4 px), *badge* terbaca jelas dan tidak menutupi teks penting, serta *crop* maupun *overlay* bersih. Ulangi langkah 2 hingga 4 bila ada pergeseran koordinat.
5. **Render *file* produksi dan rapikan folder kerja.** Jalankan perintah produksi, lalu bersihkan *file* *preview* (serta manifes sementara apabila pengguna memilih mode gambar akhir saja):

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
- [ ] *File* PNG sumber asli tidak berubah, seluruh *link* gambar menunjuk ke *file* SVG final yang valid, serta struktur folder sesuai pilihan pengguna (`material/` + `annotation/` + `image/` untuk aset lengkap, atau hanya gambar akhir dengan *file* kerja sementara yang sudah dibersihkan).
- [ ] Setiap kode *badge* pada SVG selaras dengan kode yang disebut di dalam teks dan tabel dokumen terkait.
- [ ] Setiap penggunaan `overlays` untuk sanitasi data dicatat secara transparan pada ringkasan pekerjaan.
