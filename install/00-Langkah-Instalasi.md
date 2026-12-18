# Panduan Pemasangan Gada Wisesa

Anda tidak perlu menguasai pemrograman, membuka terminal, atau memasang perangkat tambahan di komputer untuk memakai **Gada Wisesa**. Cara termudah adalah langsung memakainya di aplikasi **Claude Desktop**, **Gemini Web**, atau **ChatGPT Desktop** (termasuk versi *browser*). Pemasangan untuk agen coding tersedia di bagian belakang bagi pengguna teknis.

## Daftar Metode Pemasangan

| No | Metode | Cocok Untuk | Tingkat Kemudahan | Panduan |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Claude (Desktop dan Web)** | Pengguna Claude Desktop atau Claude.ai | Paling mudah (cukup *upload* satu ZIP lewat **Plugins**) | [Bagian 1](#1-memakai-di-claude-desktop-dan-web) |
| 2 | **Gemini Web** | Pengguna Gemini di *browser* (`gemini.google.com`) | Mudah (ekstrak ZIP lalu *upload* folder skill satu per satu) | [Bagian 2](#2-memakai-di-gemini-web) |
| 3 | **ChatGPT (Desktop dan Web)** | Pengguna ChatGPT Desktop atau ChatGPT web | Mudah (*upload* ke Projects / Custom GPT) | [Bagian 3](#3-memakai-di-chatgpt-desktop-dan-web) |
| 4 | **Agen Coding (Antigravity, Claude Code, Codex)** | Pengguna teknis yang memakai terminal | Perlu terminal atau salin folder | [Bagian 4](#4-memakai-di-agen-coding-pengguna-teknis) |
| 5 | **Render Gambar Diagram (Opsional)** | Pengguna teknis yang perlu ekspor PNG/SVG | Perlu Node.js 18+ | [Bagian 5](#5-tambahan-render-gambar-diagram) |

---

## 1. Memakai di Claude (Desktop dan Web)

Pengguna **Claude Desktop** maupun **Claude.ai** di *browser* cukup mengunduh [dist/Gada-Wisesa.zip](../dist/Gada-Wisesa.zip) lalu meng-*upload*-nya langsung lewat menu **Plugins** (tanpa perlu meng-*upload* file satu per satu). Ikuti panduan bergambar langkah demi langkah pada [Panduan Pemasangan Claude Web dan Desktop](01-Claude-Web-Desktop.md).

---

## 2. Memakai di Gemini Web

Pengguna **Gemini Web** (`gemini.google.com`) dapat memasang skill secara langsung lewat menu **Customize > Skills**. Karena Gemini belum mendukung *upload* arsip ZIP, unduh [dist/Gada-Wisesa.zip](../dist/Gada-Wisesa.zip), ekstrak isinya ke komputer terlebih dahulu, lalu *upload* folder skill yang dibutuhkan satu per satu (minimal folder `gada-wisesa`). Ikuti panduan bergambar langkah demi langkah pada [Panduan Pemasangan Gemini Web](02-Gemini-Web.md).

---

## 3. Memakai di ChatGPT (Desktop dan Web)

Di **ChatGPT Desktop** maupun **ChatGPT** versi *browser*, Gada Wisesa dapat dipasang melalui fitur **Projects** atau **Custom GPT**.

1. Unduh [dist/Gada-Wisesa.zip](../dist/Gada-Wisesa.zip) (klik **Download raw file** di GitHub), ekstrak *file* tersebut, lalu buka folder `skills/gada-wisesa/` yang berisi `SKILL.md` dan empat *file* di dalam subfolder `references/`.
2. Buka aplikasi **ChatGPT Desktop** atau ChatGPT di *browser*, lalu buat sebuah **Project** baru (atau buka menu pembuatan **Custom GPT**).
3. *Upload* kelima *file* tadi ke bagian **Project Files** atau **Knowledge**.
4. Salin arahan berikut ke kolom **Instructions**.

```text
Setiap kali diminta menulis atau menyunting dokumen berbahasa Indonesia, selalu baca SKILL.md terlebih dahulu. Pilih panduan yang sesuai di folder references, ikuti kaidah bahasanya, lalu tinjau ulang draf dari sudut pandang pembaca sebelum menjawab.
```

5. Simpan perubahan, lalu mulai meminta dokumen yang Anda butuhkan.

---

## 4. Memakai di Agen Coding (Pengguna Teknis)

**Lewati bagian ini** jika Anda sudah cukup memakai aplikasi desktop atau *browser* pada Bagian 1 hingga Bagian 3. Panduan berikut ditujukan bagi pengguna teknis yang menggunakan agen coding lokal seperti Antigravity, Claude Code, atau OpenAI Codex.

### 4.1 Cara Cepat (Satu Perintah)

Jalankan perintah berikut di terminal untuk memasang seluruh skill secara otomatis.

```bash
npx skills add zulfahmi-ardiansah/pub-gada-wisesa
```

Setelah selesai, buka sesi percakapan baru agar agen membaca daftar skill terbaru.

### 4.2 Salin Folder Manual

Jika hanya ingin memasang sebagian skill, ekstrak [dist/Gada-Wisesa.zip](../dist/Gada-Wisesa.zip) atau salin folder yang dibutuhkan dari `skills/` ke lokasi skill agen Anda. Untuk penulisan dokumen umum, cukup salin folder `skills/gada-wisesa/`.

| Aplikasi / Cakupan | Lokasi Folder |
| :--- | :--- |
| Proyek lintas agen (disarankan untuk tim) | `.agents/skills/` |
| Antigravity (Windows) | `%USERPROFILE%\.gemini\config\skills\` |
| Antigravity (macOS / Linux) | `~/.gemini/config/skills/` |
| Claude Code | `~/.claude/skills/` atau `.claude/skills/` |
| OpenAI Codex | `~/.codex/skills/` atau `.agents/skills/` |

---

## 5. Tambahan Render Gambar Diagram

**Lewati bagian ini** jika Anda hanya ingin menulis dokumen atau memakai diagram Mermaid bawaan di chat.

Langkah ini hanya diperlukan bagi pengguna teknis yang ingin mengekspor diagram BPMN, *use case*, atau *preview* PNG ke *file* lokal lewat `gada-viz-diagram`. Pastikan Node.js 18 atau lebih baru sudah terpasang, lalu jalankan perintah berikut satu kali per komputer.

```bash
npm install -g --allow-scripts=puppeteer @mermaid-js/mermaid-cli@12.2.0 bpmn-to-image@0.10.0 puppeteer@25.19.0 github:zulfahmi-ardiansah/pub-use-to-case
```

---

## 6. Pertanyaan Umum

### Apakah perlu memasang Node.js?

Tidak perlu. Menulis dokumen di Claude Desktop, Gemini Web, ChatGPT Desktop, *browser*, maupun agen coding tidak membutuhkan Node.js sama sekali. Node.js 18+ hanya diperlukan apabila Anda menjalankan skrip gambar (`gada-viz-annotate` atau `gada-viz-diagram`) di komputer Anda sendiri.

### Kenapa skill belum aktif setelah dipasang?

Pada menu **Plugins** di Claude, pastikan plugin **Gada wisesa** sudah berstatus **Added** (atau aktif di daftar **Settings > Plugins**). Pada **Gemini Web**, pastikan skill sudah muncul pada bagian **Installed** di tab **Customize > Skills**. Setelah itu, mulai sesi percakapan baru agar aplikasi membaca daftar skill terbaru. Anda juga dapat menyebut nama skill secara langsung di awal perintah, misalnya *"Gunakan skill `gada-wisesa`..."*.

### Bisakah skrip skill berjalan di aplikasi desktop atau web?

Jawabannya bergantung pada aplikasi yang dipakai, karena tidak semua aplikasi menyediakan lingkungan untuk menjalankan kode.

| Aplikasi | Menjalankan Skrip | Keterangan |
| :--- | :--- | :--- |
| **Claude (Web dan Desktop)** | Bisa | Skrip dijalankan di *sandbox* milik Claude, bukan di komputer Anda, selama fitur **Code execution and file creation** aktif di **Settings > Capabilities**. Skrip tanpa dependensi seperti `gada-viz-annotate` dapat langsung berjalan, sedangkan render BPMN dan *use case* pada `gada-viz-diagram` membutuhkan pustaka tambahan yang belum tentu tersedia di *sandbox*. |
| **Gemini Web** | Tidak | Skill dibaca sebagai instruksi teks. Jendela *upload* hanya menerima *file* PDF, CSV, PY, TXT, dan MD, sehingga *file* skrip `.mjs` dan `.js` tidak ikut terpasang. |
| **ChatGPT (Web dan Desktop)** | Tidak | Skill dipasang sebagai *file* referensi pada **Projects** atau **Custom GPT**, sehingga skrip Node.js di dalamnya tidak dijalankan. |
| **Agen Coding** | Bisa | Skrip berjalan langsung di komputer Anda dan membutuhkan Node.js 18+ (lihat [Bagian 5](#5-tambahan-render-gambar-diagram) untuk render diagram). |

Pada aplikasi yang tidak menjalankan skrip, `gada-wisesa` tetap dapat menulis teks, tabel, dan diagram Mermaid biasa tanpa hambatan.

### Kenapa skill dokumentasi produk tidak aktif?

Skill dokumentasi produk (`gada-doc-*`) memang dirancang hanya aktif ketika Anda meminta dokumen jenis tersebut. Dengan begitu, penulisan laporan, kajian, atau artikel sehari-hari tetap ringan dan langsung ditangani `gada-wisesa`.

### Bagaimana jika skrip terminal mengalami galat?

Panduan penanganan galat untuk skrip lokal tersedia pada tabel [Pemecahan Masalah Skrip Lokal](../README.md#63-pemecahan-masalah-skrip-lokal).
