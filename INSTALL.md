# Panduan Pemasangan Gada Wisesa

Anda tidak perlu menguasai pemrograman, membuka terminal, atau memasang perangkat tambahan di komputer untuk memakai **Gada Wisesa**. Cara termudah adalah langsung memakainya di aplikasi **Claude Desktop** atau **ChatGPT Desktop** (termasuk versi *browser*). Pemasangan untuk agen coding tersedia di bagian belakang bagi pengguna teknis.

## Daftar Metode Pemasangan

| No | Metode | Cocok Untuk | Tingkat Kemudahan | Panduan |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Claude (Desktop dan Web)** | Pengguna Claude Desktop atau Claude.ai | Paling mudah (cukup *upload* satu ZIP) | [Bagian 1](#1-memakai-di-claude-desktop-dan-web) |
| 2 | **ChatGPT (Desktop dan Web)** | Pengguna ChatGPT Desktop atau ChatGPT web | Mudah (*upload* ke Projects / Custom GPT) | [Bagian 2](#2-memakai-di-chatgpt-desktop-dan-web) |
| 3 | **Agen Coding (Antigravity, Claude Code, Codex)** | Pengguna teknis yang memakai terminal | Perlu terminal atau salin folder | [Bagian 3](#3-memakai-di-agen-coding-pengguna-teknis) |
| 4 | **Render Gambar Diagram (Opsional)** | Pengguna teknis yang perlu ekspor PNG/SVG | Perlu Node.js 18+ | [Bagian 4](#4-tambahan-render-gambar-diagram) |

---

## 1. Memakai di Claude (Desktop dan Web)

Pengguna **Claude Desktop** maupun **Claude.ai** di *browser* dapat memasang Gada Wisesa secara langsung tanpa membuka terminal.

### 1.1 Cara Tercepat: *Upload* ZIP ke Menu Skills (Disarankan)

Seluruh panduan Gada Wisesa sudah dibungkus menjadi satu *file* ZIP siap pakai sehingga Anda tidak perlu meng-*upload* dokumen satu per satu.

1. Buka [dist/Gada-Wisesa.zip](dist/Gada-Wisesa.zip) di repositori GitHub ini, lalu klik tombol **Download raw file** untuk menyimpannya di komputer Anda.
2. Buka aplikasi **Claude Desktop** (atau **Claude.ai** di *browser*), lalu masuk ke menu **Settings > Capabilities > Skills** (atau **Customize > Skills**).
3. Klik tombol **Upload skill** (atau **+ Create skill**), pilih *file* `Gada-Wisesa.zip` yang baru diunduh, lalu pastikan tombol aktifnya dalam posisi **On**.
4. Mulai percakapan baru, lalu langsung tuliskan dokumen yang ingin Anda buat.

### 1.2 Alternatif: Memakai Lewat Fitur Projects

Apabila paket akun Claude Anda belum menampilkan menu **Skills**, gunakan fitur **Projects** dengan langkah berikut.

1. Ekstrak *file* [dist/Gada-Wisesa.zip](dist/Gada-Wisesa.zip) yang sudah Anda unduh, lalu buka folder `skills/gada-wisesa/`. Di dalamnya terdapat lima *file* panduan, yaitu `SKILL.md` dan empat *file* di dalam subfolder `references/`.
2. Buat sebuah **Project** baru di Claude Desktop atau Claude.ai.
3. Pada bagian **Project Knowledge**, *upload* kelima *file* tersebut.
4. Salin arahan berikut ke kolom **Project Instructions**.

```text
Setiap kali diminta menulis atau menyunting dokumen berbahasa Indonesia, selalu baca SKILL.md terlebih dahulu. Pilih panduan yang sesuai di folder references, ikuti kaidah bahasanya, lalu tinjau ulang draf dari sudut pandang pembaca sebelum menjawab.
```

5. Simpan pengaturan tersebut, lalu mulai percakapan baru di dalam Project Anda.

---

## 2. Memakai di ChatGPT (Desktop dan Web)

Di **ChatGPT Desktop** maupun **ChatGPT** versi *browser*, Gada Wisesa dapat dipasang melalui fitur **Projects** atau **Custom GPT**.

1. Unduh [dist/Gada-Wisesa.zip](dist/Gada-Wisesa.zip) (klik **Download raw file** di GitHub), ekstrak *file* tersebut, lalu buka folder `skills/gada-wisesa/` yang berisi `SKILL.md` dan empat *file* di dalam subfolder `references/`.
2. Buka aplikasi **ChatGPT Desktop** atau ChatGPT di *browser*, lalu buat sebuah **Project** baru (atau buka menu pembuatan **Custom GPT**).
3. *Upload* kelima *file* tadi ke bagian **Project Files** atau **Knowledge**.
4. Salin arahan berikut ke kolom **Instructions**.

```text
Setiap kali diminta menulis atau menyunting dokumen berbahasa Indonesia, selalu baca SKILL.md terlebih dahulu. Pilih panduan yang sesuai di folder references, ikuti kaidah bahasanya, lalu tinjau ulang draf dari sudut pandang pembaca sebelum menjawab.
```

5. Simpan perubahan, lalu mulai meminta dokumen yang Anda butuhkan.

---

## 3. Memakai di Agen Coding (Pengguna Teknis)

**Lewati bagian ini** jika Anda sudah cukup memakai aplikasi desktop atau *browser* pada Bagian 1 dan Bagian 2. Panduan berikut ditujukan bagi pengguna teknis yang menggunakan agen coding lokal seperti Antigravity, Claude Code, atau OpenAI Codex.

### 3.1 Cara Cepat (Satu Perintah)

Jalankan perintah berikut di terminal untuk memasang seluruh skill secara otomatis.

```bash
npx skills add zulfahmi-ardiansah/pub-gada-wisesa
```

Setelah selesai, buka sesi percakapan baru agar agen membaca daftar skill terbaru.

### 3.2 Salin Folder Manual

Jika hanya ingin memasang sebagian skill, ekstrak [dist/Gada-Wisesa.zip](dist/Gada-Wisesa.zip) atau salin folder yang dibutuhkan dari `skills/` ke lokasi skill agen Anda. Untuk penulisan dokumen umum, cukup salin folder `skills/gada-wisesa/`.

| Aplikasi / Cakupan | Lokasi Folder |
| :--- | :--- |
| Proyek lintas agen (disarankan untuk tim) | `.agents/skills/` |
| Antigravity (Windows) | `%USERPROFILE%\.gemini\config\skills\` |
| Antigravity (macOS / Linux) | `~/.gemini/config/skills/` |
| Claude Code | `~/.claude/skills/` atau `.claude/skills/` |
| OpenAI Codex | `~/.codex/skills/` atau `.agents/skills/` |

---

## 4. Tambahan Render Gambar Diagram

**Lewati bagian ini** jika Anda hanya ingin menulis dokumen atau memakai diagram Mermaid bawaan di chat.

Langkah ini hanya diperlukan bagi pengguna teknis yang ingin mengekspor diagram BPMN, *use case*, atau *preview* PNG ke *file* lokal lewat `gada-viz-diagram`. Pastikan Node.js 18 atau lebih baru sudah terpasang, lalu jalankan perintah berikut satu kali per komputer.

```bash
npm install -g --allow-scripts=puppeteer @mermaid-js/mermaid-cli@12.2.0 bpmn-to-image@0.10.0 puppeteer@25.19.0 github:zulfahmi-ardiansah/pub-use-to-case
```

---

## 5. Pertanyaan Umum

### Apakah perlu memasang Node.js?

Tidak perlu. Menulis dokumen di Claude Desktop, ChatGPT Desktop, *browser*, maupun agen coding tidak membutuhkan Node.js sama sekali. Node.js 18+ hanya diperlukan apabila Anda menjalankan skrip gambar lokal (`gada-viz-annotate` atau `gada-viz-diagram`).

### Kenapa skill belum aktif setelah dipasang?

Pada menu **Skills** Claude, pastikan tombol skill sudah dalam posisi **On**. Setelah itu, mulai sesi percakapan baru agar aplikasi membaca daftar skill terbaru. Anda juga dapat menyebut nama skill secara langsung di awal perintah, misalnya *"Gunakan skill `gada-wisesa`..."*.

### Bisakah aplikasi desktop atau web menjalankan skrip lokal?

Tidak. Di Claude Desktop, ChatGPT Desktop, dan versi *browser*, pemakaian cukup mengandalkan `gada-wisesa` untuk menulis teks, tabel, dan diagram Mermaid biasa. Skrip lokal untuk merender gambar hanya berjalan di agen coding.

### Kenapa skill dokumentasi produk tidak aktif?

Skill dokumentasi produk (`gada-doc-*`) memang dirancang hanya aktif ketika Anda meminta dokumen jenis tersebut. Dengan begitu, penulisan laporan, kajian, atau artikel sehari-hari tetap ringan dan langsung ditangani `gada-wisesa`.

### Bagaimana jika skrip terminal mengalami galat?

Panduan penanganan galat untuk skrip lokal tersedia pada tabel [Pemecahan Masalah Skrip Lokal](README.md#63-pemecahan-masalah-skrip-lokal).
