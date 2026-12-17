# Gada Wisesa

**Gada Wisesa** merupakan kumpulan *agent skill* untuk penyusunan dokumen formal berbahasa Indonesia berstandar tinggi (EYD/PUEBI) beserta kemampuan pembuatan diagram tervalidasi dan anotasi tangkapan layar (*screenshot*) berformat SVG. Paket ini bersifat lintas domain (*domain-agnostic*) dan mengikuti tata letak standar `skills/` yang kompatibel lintas agen AI.

---

## 1. Daftar Skill di Dalam Paket

| Skill | Peran Utama | Dependensi |
| :--- | :--- | :--- |
| **`gada-wisesa`** | Standar penulisan formal Bahasa Indonesia (EYD/PUEBI) lintas domain, bebas *em-dash*, bebas daftar definisi kaku, model leksikal 3-lapis, protokol glosarium, tabel adaptif, lima mode audiens, serta lima profil dokumen (`wiki`, `user-manual`, `laporan`, `sop`, `spesifikasi-teknis`). | Tidak ada |
| **`gada-diagram`** | Pembuatan, pemeriksaan *lint*, dan rendering diagram (BPMN 2.0, UML *use case*, *sequence*, arsitektur sistem, alur integrasi, *flowchart*, dan Mermaid lain) ke `image.svg` atau pratinjau PNG, serta panduan Mermaid inline. | Node.js dan paket global opsional untuk mode SVG |
| **`gada-annotate`** | Pembuatan tangkapan layar beranotasi vektor SVG deterministik dengan kotak sorotan, *badge* bernomor (`A1`, `B2`), pemotongan tepi (*crop*), dan *overlay* sanitasi data dari manifes JSON. | Node.js saja (tanpa dependensi npm eksternal) |

Ketiga skill bersifat *model-invoked* sehingga agen AI dapat memicu masing-masing skill secara otomatis sesuai konteks, memanggil `gada-diagram` atau `gada-annotate` dari dalam `gada-wisesa`, sekaligus tetap mendukung pemanggilan eksplisit oleh pengguna.

---

## 2. Struktur Repositori

```text
personal-gada-wisesa/
├── README.md
└── skills/
    ├── gada-wisesa/
    │   ├── SKILL.md
    │   └── references/
    │       ├── wiki.md
    │       ├── user-manual.md
    │       ├── laporan.md
    │       ├── sop.md
    │       └── spesifikasi-teknis.md
    ├── gada-diagram/
    │   ├── SKILL.md
    │   ├── references/
    │   ├── examples/
    │   └── scripts/
    │       ├── render.js
    │       └── render.test.js
    └── gada-annotate/
        ├── SKILL.md
        └── scripts/
            ├── annotate.mjs
            └── annotate.test.mjs
```

---

## 3. Cara Pemasangan

### 3.1 Pemasangan Lintas Agen (Direkomendasikan)

Salin ketiga folder di dalam `skills/` ke direktori skill agen AI pilihan Anda:

| Cakupan | Lokasi Direktori | Keterangan |
| :--- | :--- | :--- |
| Repositori proyek (lintas agen) | `.agents/skills/` | Berlaku untuk seluruh kolaborator pada repositori proyek terkait. |
| Global Antigravity (Windows) | `%USERPROFILE%\.gemini\config\skills\` | Berlaku di seluruh proyek pada perangkat lokal. |
| Global Antigravity (macOS/Linux) | `~/.gemini/config/skills/` | Berlaku di seluruh proyek pada perangkat lokal. |

### 3.2 Persiapan Dependensi Opsional untuk `gada-diagram`

Mode Mermaid inline pada `gada-wisesa` dan skrip `gada-annotate` tidak memerlukan instalasi paket tambahan. Untuk menjalankan rendering SVG/PNG dan pemeriksaan visual pada `gada-diagram`, pasang pustaka berikut satu kali secara global:

```bash
npm install -g --allow-scripts=puppeteer @mermaid-js/mermaid-cli@12.2.0 bpmn-to-image@0.10.0 puppeteer@25.19.0 github:zulfahmi-ardiansah/pub-use-to-case
```

---

## 4. Contoh Penggunaan

Instruksi dapat diberikan secara langsung pada *prompt* agen AI:

### 4.1 Penulisan Dokumen Umum dan Profil Khusus

> "Gunakan skill `gada-wisesa` untuk menyusun dokumentasi arsitektur layanan pembayaran ini dengan profil spesifikasi teknis."

> "Gunakan skill `gada-wisesa` mode eksekutif untuk merapikan laporan evaluasi triwulan berikut."

> "Gunakan `gada-wisesa` profil user manual dan `gada-annotate` untuk menyusun panduan pengguna dari tangkapan layar di folder `material/`."

### 4.2 Pembuatan Diagram Tervalidasi

> "Gunakan `gada-diagram` untuk membuat diagram BPMN proses persetujuan pengajuan dan render pratinjau PNG-nya terlebih dahulu."

---

## 5. Pengujian Skrip

Jalankan pengujian otomatis bawaan Node.js untuk memverifikasi fungsi *lint*, dekorator diagram, dan renderer anotasi SVG:

```bash
node --test skills/gada-diagram/scripts/render.test.js
node --test skills/gada-annotate/scripts/annotate.test.mjs
```
