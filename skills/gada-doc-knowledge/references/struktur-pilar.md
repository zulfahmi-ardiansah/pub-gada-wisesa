# Struktur 6 Pilar Dokumentasi Produk (`gada-doc-knowledge`)

Panduan ini merinci struktur direktori dan kerangka isi tiap pilar di dalam satu folder modul (`<NN>-<Nama-Modul>/`).

---

## 1. Struktur Folder Modul

```text
<NN>-<Nama-Modul>/
├── A-Pendahuluan/
│   ├── A.1-Perkenalan.md
│   └── A.2-Daftar-Istilah.md
├── B-Analisis-Kebutuhan/
│   ├── B.1-Perkenalan.md
│   ├── B.2-Fungsional.md
│   └── B.3-Non-Fungsional.md
├── C-Proses-Bisnis/
│   ├── C.0-Lampiran/
│   │   ├── 1-Level-0/               # annotation.bpmn + image.svg
│   │   └── 2-<Nama-Proses>/         # annotation.bpmn + image.svg
│   ├── C.1-Perkenalan.md
│   └── C.2-<Nama-Proses>.md
├── D-Detail-Fitur/
│   ├── D.1-Perkenalan.md
│   └── D.2-<Nama-Grup>/
│       ├── D.2.1-Perkenalan.md
│       └── D.2.2-<Nama-Objek>/
│           ├── 0-Lampiran/
│           │   └── 1-Skenario-Penggunaan/  # annotation.xml + image.svg
│           ├── 1-Perkenalan.md
│           └── 2-Fungsi/
│               ├── 2.0-Lampiran/
│               │   └── 1.0-Alur-Kerja/     # annotation.txt + image.svg
│               └── 2.1-<Nama-Fungsi>.md
├── E-Integrasi-Sistem/
│   ├── E.0-Lampiran/
│   │   ├── 1-Perkenalan/            # annotation.txt + image.svg (arsitektur)
│   │   └── 2-<Nama-Integrasi>/      # annotation.txt + image.svg (alur I.1..I.n)
│   ├── E.1-Perkenalan.md
│   ├── E.2-Pemanfaatan-Data-Lintas-Modul.md
│   └── E.3-<Nama-Integrasi-Eksternal>.md
└── F-Catatan/
    ├── F.1-Perkenalan.md
    ├── F.2-Ketiadaan-Tampilan-Antarmuka.md
    └── F.3-Taksonomi-Proses-Bisnis-dan-Fitur.md
```

---

## 2. Kerangka Isi per Pilar

### Pilar A: Pendahuluan

| *File* | Isi Wajib |
| :--- | :--- |
| `A.1-Perkenalan.md` | Paragraf pembuka fungsi modul dan perannya di dalam ekosistem produk, `## Ruang Lingkup Modul` (`No \| Bagian \| Cakupan Pengelolaan`) per grup fitur, serta `## Daftar Peran` (`No \| Peran \| Tanggung Jawab Utama`). |
| `A.2-Daftar-Istilah.md` | Tabel glosarium modul (`No \| Istilah \| Penjelasan`) yang menjadi acuan istilah seluruh pilar. |

### Pilar B: Analisis Kebutuhan

| *File* | Isi Wajib |
| :--- | :--- |
| `B.1-Perkenalan.md` | Pengantar singkat cakupan kebutuhan fungsional dan nonfungsional modul. |
| `B.2-Fungsional.md` | Dikelompokkan dengan `## <Nama Grup Fitur>`, masing-masing memuat tabel `No \| Objek Terkait \| Deskripsi Kebutuhan \| Rasional`. |
| `B.3-Non-Fungsional.md` | Aspek kualitas yang relevan (keamanan dan otorisasi, *audit trail*, kinerja, keandalan, ketersediaan, kepatuhan) dalam tabel `No \| Kategori \| Deskripsi Kebutuhan \| Rasional`. |

### Pilar C: Proses Bisnis

| *File* | Isi Wajib |
| :--- | :--- |
| `C.1-Perkenalan.md` | `## Diagram Proses` (menampilkan BPMN Level 0 `C.0-Lampiran/1-Level-0/image.svg`), diikuti ringkasan tiap proses dengan heading `### P.<N> <Nama Proses>` bertautan ke *file* proses terkait. |
| `C.<n>-<Nama-Proses>.md` | Dibuka kalimat `Proses ini **(P.<N>)** ...`, diikuti `## Diagram Proses` (BPMN detail *swimlane*), lalu `## Alur Kerja` berisi subbab `### P.<N>.<m> <Nama Langkah>` yang cocok persis dengan kode aktivitas di BPMN dan bertautan ke halaman fungsi pada Pilar D. |

### Pilar D: Detail Fitur

1. **`D.1-Perkenalan.md` dan `D.<g>.1-Perkenalan.md`.** Ringkasan peta grup fitur dan daftar objek di dalamnya.
2. **Halaman Objek (`1-Perkenalan.md`).** Memuat paragraf definisi objek dan batasan kewenangan utamanya, diikuti `## Skenario Penggunaan` (gambar diagram *use case* `0-Lampiran/1-Skenario-Penggunaan/image.svg` serta tabel spesifikasi dua kolom `\| Use Case \| U.<grup>.<objek> \|` dengan baris **Name**, **Actors**, **Description**, **Trigger**, **Preconditions**, **Postconditions**, **Normal Flow**, **Alternative Flows**, **Exceptions**, **Assumptions**, dan **Notes and Issues**), lalu `## Daftar Fungsi` (`No \| Fungsi \| Peran Pelaku \| Cakupan Aktivitas`) bertautan ke tiap *file* di `2-Fungsi/`.
3. **Halaman Fungsi (`2.<x>-<Nama-Fungsi>.md`).** Memuat paragraf pembuka fungsi dan peran pelakunya, diikuti `## Alur Kerja` (diagram *sequence* `2.0-Lampiran/<x>.0-Alur-Kerja/image.svg` dan tahapan bernomor `### 1. ...`, `### 2. ...` termasuk cabang validasi/konfirmasi), lalu `## Tampilan Antarmuka` (tahapan layar bernomor dengan gambar beranotasi dari `gada-viz-annotate` serta tabel `No \| Kode \| Nama Elemen \| Wajib \| Aturan dan Keterangan`, atau rujukan ke Pilar F bila *screenshot* belum tersedia).

### Pilar E: Integrasi Sistem

| *File* | Isi Wajib |
| :--- | :--- |
| `E.1-Perkenalan.md` | `## Arsitektur Sistem` (diagram `E.0-Lampiran/1-Perkenalan/image.svg` + paragraf penjelasan garis putus-putus vs garis penuh), `## Daftar Komponen` (`No \| Komponen \| Peran dalam Integrasi`), dan `## Daftar Proses` (`No \| Proses Integrasi \| Arah \| Pemicu \| Mode`) bertautan ke `E.2`, `E.3`, dan seterusnya. |
| `E.<n>-<Nama-Integrasi>.md` | `## Alur Integrasi` (diagram alur `I.1..I.n`), subbab `### I.<k> <Label>` yang cocok persis dengan diagram (pemicu, data, mekanisme, penanganan gagal), diikuti `## Proses Bisnis Terkait` dan `## Fitur Terkait`. |

### Pilar F: Catatan

| *File* | Isi Wajib |
| :--- | :--- |
| `F.1-Perkenalan.md` | Ringkasan isi catatan modul. |
| `F.2-Ketiadaan-Tampilan-Antarmuka.md` | Inventaris transparan fungsi yang belum memiliki *screenshot* beserta alasannya. |
| `F.3-Taksonomi-Proses-Bisnis-dan-Fitur.md` | Sumber peta struktur resmi modul (daftar proses `P.<N>`, grup `D.<g>`, objek `D.<g>.<o>`, fungsi `2.<x>`, dan integrasi `E.<n>`). |
