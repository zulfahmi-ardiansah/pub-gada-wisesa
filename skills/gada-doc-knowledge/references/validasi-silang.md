# Audit Validasi Silang (`gada-doc-knowledge`)

Jalankan enam pemeriksaan silang berikut sebelum dokumentasi satu modul dinyatakan selesai. Kegagalan kecocokan antarpilar harus diperbaiki pada sumbernya hingga seluruh butir lulus.

---

## 1. Matriks Pemeriksaan Silang Antarpilar

| No | Dimensi Validasi | Sumber Acuan | Target yang Harus Cocok Persis |
| :---: | :--- | :--- | :--- |
| 1 | **Konsistensi Peran** | Tabel `## Daftar Peran` pada `A.1-Perkenalan.md` | Nama *lane* BPMN di Pilar C, nama aktor *use case* di Pilar D, partisipan *sequence* di Pilar D, dan kolom `Peran Pelaku` pada tabel daftar fungsi. |
| 2 | **Sinkronisasi Proses Bisnis** | Taksonomi `P.<N>` di Pilar F & BPMN Level 0 (`C.1-Perkenalan.md`) | Jumlah dan kode *file* `C.<n>-<Nama-Proses>.md`, judul *pool* BPMN detail (`P.<N> <Nama>`), serta kecocokan karakter demi karakter setiap kode `P.<N>.<m>` pada BPMN dengan heading `### P.<N>.<m>` di bawah `## Alur Kerja`. |
| 3 | **Sinkronisasi Objek dan Fungsi** | Taksonomi Grup/Objek/Fungsi di Pilar F | Jumlah oval `<usecase>` pada `annotation.xml`, daftar baris pada `## Daftar Fungsi` di `1-Perkenalan.md`, dan *file* fisik di folder `2-Fungsi/`. |
| 4 | **Sinkronisasi *Sequence* dan Antarmuka** | Diagram `annotation.txt` (`2.0-Lampiran/`) dan `## Alur Kerja` | Urutan subbab bernomor `### 1.`, `### 2.` pada `## Alur Kerja`, kecocokan seluruh kode *badge* (`A1`, `A2`, ...) pada `## Tampilan Antarmuka` dengan SVG terkait, dan pencatatan di `F.2` bila *screenshot* belum ada. |
| 5 | **Sinkronisasi Integrasi Sistem** | Diagram Arsitektur (`E.1-Perkenalan.md`) dan Alur Integrasi (`E.<n>`) | Setiap komponen pada diagram arsitektur muncul di `## Daftar Komponen`; setiap kode `I.<k>` pada diagram alur integrasi memiliki heading `### I.<k>` identik; seluruh proses di `## Daftar Proses` memiliki *file* padanan. |
| 6 | **Validitas Visual, *Link*, dan Bahasa** | Seluruh *file* Markdown dan lampiran | Seluruh render `gada-viz-diagram` lulus `0 lint issue(s)` dan sudah dicek *preview* PNG-nya; seluruh *link* relatif antar-pilar (`../D-Detail-Fitur/...`, `../C-Proses-Bisnis/...`) valid; seluruh teks mematuhi `gada-wisesa` (nol *em-dash*, nol daftar definisi kaku). |

---

## 2. Daftar Periksa Penyelesaian Modul

- [ ] Seluruh 6 pilar (`A` hingga `F`) lengkap dan selaras dengan taksonomi di `F.3`.
- [ ] Seluruh nama peran di teks, BPMN, *use case*, dan *sequence* identik.
- [ ] Seluruh kode langkah (`P.<N>.<m>`, `I.<k>`) pada diagram cocok karakter demi karakter dengan judul subbabnya.
- [ ] Seluruh diagram dari `gada-viz-diagram` berstatus `0 lint issue(s)` dan telah diperiksa visualnya melalui PNG *preview*.
- [ ] Seluruh *screenshot* pada `## Tampilan Antarmuka` cocok kode *badge*-nya dengan `gada-viz-annotate`, atau ketiadaannya tercatat di `F.2`.
- [ ] Nol *link* relatif rusak di seluruh modul dan seluruh prosa mematuhi `gada-wisesa`.
