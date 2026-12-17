# Gada Wisesa

**Gada Wisesa** merupakan kumpulan *agent skill* modular untuk penulisan dokumen formal berbahasa Indonesia (EYD/PUEBI), pembuatan visual dokumentasi (diagram dan anotasi *screenshot* SVG), serta *workflow* produksi dokumentasi produk dan pengujian QA. Seluruh skill disusun mengikuti tata letak standar `skills/` yang kompatibel lintas agen AI.

---

## 1. Arsitektur 2 Lapis dan Daftar Skill

Paket ini dipisahkan secara tegas menjadi **Lapis 1 (Fondasi & Utility Visual)** dan **Lapis 2 (*Workflow* Produksi Dokumen)** sehingga Anda dapat memasang fondasinya saja atau menambahkan *workflow* sesuai kebutuhan proyek:

```text
Lapis 2: Workflow Produksi Dokumen (gada-doc-*)
├── gada-doc-knowledge   ──▶ memakai gada-wisesa + gada-viz-diagram + gada-viz-annotate
├── gada-doc-manual      ──▶ memakai gada-wisesa + gada-viz-annotate
└── gada-doc-test        ──▶ memakai gada-wisesa

Lapis 1: Fondasi Penulisan dan Utility Visual
├── gada-wisesa          (standar bahasa, kalimat mengalir, istilah, tabel, 4 tujuan komunikasi)
├── gada-viz-diagram     (BPMN, Use Case, Sequence, Arsitektur, Flowchart + render.js)
└── gada-viz-annotate    (anotasi screenshot vektor SVG + annotate.mjs)
```

### Lapis 1: Fondasi Penulisan dan Utility Visual

| Skill | Peran Utama | Dependensi |
| :--- | :--- | :--- |
| **`gada-wisesa`** | Standar penulisan formal Bahasa Indonesia (EYD/PUEBI), bebas *em-dash*, bebas daftar definisi kaku, anti-padanan Indonesia janggal, tabel adaptif, lima mode audiens, dan 4 pilar tujuan komunikasi (`pengetahuan`, `analisis`, `usulan`, `panduan`). | Tidak ada |
| **`gada-viz-diagram`** | Pembuatan, pemeriksaan *lint*, dan rendering diagram (BPMN 2.0, UML *use case*, *sequence*, arsitektur sistem, alur integrasi, *flowchart*, dan Mermaid lain) ke `image.svg` atau *preview* PNG, serta panduan Mermaid *inline*. | Node.js dan paket global opsional untuk mode SVG |
| **`gada-viz-annotate`** | Pembuatan *screenshot* beranotasi vektor SVG deterministik dengan kotak sorotan, *badge* bernomor (`A1`, `B2`), *crop*, dan *overlay* sanitasi data dari manifes JSON. | Node.js saja (tanpa dependensi npm eksternal) |

### Lapis 2: *Workflow* Produksi Dokumen

| Skill | Peran Utama | Skill Fondasi yang Dipakai |
| :--- | :--- | :--- |
| **`gada-doc-knowledge`** | *Workflow* dokumentasi pengetahuan produk (*product knowledge*) 6 pilar (`A-Pendahuluan` hingga `F-Catatan`), gerbang taksonomi, dan audit validasi silang antarpilar. | `gada-wisesa`, `gada-viz-diagram`, `gada-viz-annotate` |
| **`gada-doc-manual`** | *Workflow* panduan pengguna aplikasi (*user manual*) berbasis bukti *screenshot*, gerbang klarifikasi rute, struktur tugas multi-tahap, tabel ringkasan dan formulir, serta verifikasi layar. | `gada-wisesa`, `gada-viz-annotate` |
| **`gada-doc-test`** | *Workflow* penyusunan spesifikasi *test script* QA (`UI`, `FT`, `E2E`) berpola *User Story* menuju *Task*, gerbang pertanyaan awal, skema kode anti-duplikat, indeks dua tingkat, `01-Open-Questions.md`, dan katalog uji *field*. | `gada-wisesa` |

---

## 2. Struktur Repositori

```text
personal-gada-wisesa/
├── README.md
└── skills/
    ├── gada-wisesa/
    │   ├── SKILL.md
    │   └── references/
    │       ├── pengetahuan.md
    │       ├── analisis.md
    │       ├── usulan.md
    │       └── panduan.md
    ├── gada-viz-diagram/
    │   ├── SKILL.md
    │   ├── references/
    │   ├── examples/
    │   └── scripts/
    │       ├── render.js
    │       └── render.test.js
    ├── gada-viz-annotate/
    │   ├── SKILL.md
    │   └── scripts/
    │       ├── annotate.mjs
    │       └── annotate.test.mjs
    ├── gada-doc-knowledge/
    │   ├── SKILL.md
    │   ├── examples/
    │   └── references/
    │       ├── struktur-pilar.md
    │       └── validasi-silang.md
    ├── gada-doc-manual/
    │   ├── SKILL.md
    │   └── examples/
    └── gada-doc-test/
        ├── SKILL.md
        ├── examples/
        └── references/
            ├── kerangka-ui-ft-e2e.md
            └── katalog-uji-field.md
```

---

## 3. Cara Pemasangan

### 3.1 Pemasangan Lintas Agen

Salin seluruh folder skill (atau hanya skill yang dibutuhkan) dari `skills/` ke direktori skill agen AI pilihan Anda:

| Cakupan | Lokasi Direktori | Keterangan |
| :--- | :--- | :--- |
| Repositori proyek (lintas agen) | `.agents/skills/` | Berlaku untuk seluruh kolaborator pada repositori proyek terkait. |
| Global Antigravity (Windows) | `%USERPROFILE%\.gemini\config\skills\` | Berlaku di seluruh proyek pada perangkat lokal. |
| Global Antigravity (macOS/Linux) | `~/.gemini/config/skills/` | Berlaku di seluruh proyek pada perangkat lokal. |

### 3.2 Persiapan Dependensi Opsional untuk `gada-viz-diagram`

Mode Mermaid *inline* pada `gada-wisesa` dan skrip `gada-viz-annotate` tidak memerlukan instalasi paket tambahan. Untuk menjalankan rendering SVG/PNG dan pemeriksaan visual pada `gada-viz-diagram`, pasang pustaka berikut satu kali secara global:

```bash
npm install -g --allow-scripts=puppeteer @mermaid-js/mermaid-cli@12.2.0 bpmn-to-image@0.10.0 puppeteer@25.19.0 github:zulfahmi-ardiansah/pub-use-to-case
```

---

## 4. Contoh Penggunaan

> "Gunakan skill `gada-wisesa` untuk menyusun kajian perbandingan tiga opsi layanan beserta estimasi biayanya."

> "Gunakan `gada-doc-manual` untuk menyusun panduan pengguna dari *screenshot* di folder `material/`."

> "Gunakan `gada-doc-knowledge` untuk memetakan taksonomi dan menyusun dokumentasi 6 pilar modul Penagihan."

> "Gunakan `gada-doc-test` untuk menyusun *test script* `UI`, `FT`, dan `E2E` modul Manajemen Pengguna."

> "Gunakan `gada-viz-diagram` untuk membuat diagram BPMN proses persetujuan pengajuan dan render *preview* PNG-nya."

---

## 5. Pengujian Skrip

Jalankan pengujian otomatis bawaan Node.js untuk memverifikasi fungsi *lint*, dekorator diagram, dan renderer anotasi SVG:

```bash
node --test skills/gada-viz-diagram/scripts/render.test.js
node --test skills/gada-viz-annotate/scripts/annotate.test.mjs
```
