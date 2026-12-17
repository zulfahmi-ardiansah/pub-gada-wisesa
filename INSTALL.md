# Panduan Pemasangan Gada Wisesa

Anda tidak perlu menguasai pemrograman atau memasang aplikasi tambahan di komputer untuk memakai **Gada Wisesa**. Pilih metode pemasangan yang sesuai dengan aplikasi AI yang biasa Anda gunakan pada daftar berikut.

## Daftar Metode Pemasangan

| No | Metode | Cocok Untuk | Perlu Aplikasi Tambahan? | Panduan |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Claude.ai (Web)** | Pengguna Claude di *browser* | Tidak perlu | [Bagian 1](#1-memakai-di-claudeai) |
| 2 | **ChatGPT (Web)** | Pengguna ChatGPT di *browser* | Tidak perlu | [Bagian 2](#2-memakai-di-chatgpt) |
| 3 | **Agen Coding (Otomatis)** | Pengguna Antigravity, Claude Code, atau Codex | Lewat satu perintah terminal | [Bagian 3.1](#31-cara-cepat-satu-perintah) |
| 4 | **Salin Folder Manual** | Pengguna agen coding yang hanya ingin sebagian skill | Cukup salin folder | [Bagian 3.2](#32-salin-folder-manual) |
| 5 | **Render Gambar Diagram (Opsional)** | Pengguna teknis yang ingin menyimpan diagram ke PNG/SVG | Perlu Node.js 18+ | [Bagian 4](#4-tambahan-render-gambar-diagram) |

---

## Persiapan Awal untuk Pengguna Web

Jika Anda memakai **Claude.ai** atau **ChatGPT** di *browser*, siapkan lima *file* dari repositori ini terlebih dahulu.

1. Buka halaman utama repositori ini di GitHub, klik tombol hijau **Code**, lalu pilih **Download ZIP**.
2. Ekstrak *file* ZIP tersebut di komputer Anda, lalu buka folder `skills/gada-wisesa/`.
3. Di dalam folder tersebut terdapat lima *file* yang akan Anda *upload*, yaitu `SKILL.md` dan empat *file* di dalam subfolder `references/`.

---

## 1. Memakai di Claude.ai

Anda dapat memakai `gada-wisesa` di Claude.ai melalui fitur **Projects** maupun menu **Skills**.

1. Buat sebuah **Project** baru di Claude.ai.
2. Pada bagian **Project Knowledge**, *upload* kelima *file* tadi (`SKILL.md` dan empat *file* dari `references/`). Jika paket akun Anda menyediakan menu **Skills**, Anda juga dapat meng-*upload* kelima *file* tersebut langsung di sana.
3. Salin arahan berikut ke kolom **Project Instructions**.

```text
Setiap kali diminta menulis atau menyunting dokumen berbahasa Indonesia, selalu baca SKILL.md terlebih dahulu. Pilih panduan yang sesuai di folder references, ikuti kaidah bahasanya, lalu tinjau ulang draf dari sudut pandang pembaca sebelum menjawab.
```

4. Simpan pengaturan tersebut, lalu mulai percakapan baru di dalam Project Anda.

---

## 2. Memakai di ChatGPT

Di ChatGPT, `gada-wisesa` dapat dipasang melalui fitur **Projects** maupun **Custom GPT**.

1. Buat sebuah **Project** baru di ChatGPT (atau buka menu pembuatan **Custom GPT**).
2. *Upload* kelima *file* tadi (`SKILL.md` dan empat *file* dari `references/`) ke bagian **Project Files** atau **Knowledge**.
3. Salin arahan berikut ke kolom **Instructions**.

```text
Setiap kali diminta menulis atau menyunting dokumen berbahasa Indonesia, selalu baca SKILL.md terlebih dahulu. Pilih panduan yang sesuai di folder references, ikuti kaidah bahasanya, lalu tinjau ulang draf dari sudut pandang pembaca sebelum menjawab.
```

4. Simpan perubahan, lalu mulai meminta dokumen yang Anda butuhkan.

---

## 3. Memakai di Agen Coding

Agen coding yang membaca folder skill lokal seperti Antigravity, Claude Code, dan OpenAI Codex mendukung pemasangan otomatis maupun salin manual.

### 3.1 Cara Cepat (Satu Perintah)

Jalankan perintah berikut di terminal untuk memasang seluruh skill secara otomatis.

```bash
npx skills add zulfahmi-ardiansah/pub-gada-wisesa
```

Setelah selesai, buka sesi percakapan baru agar agen membaca daftar skill terbaru.

### 3.2 Salin Folder Manual

Jika hanya ingin memasang sebagian skill, salin folder yang dibutuhkan dari `skills/` ke lokasi skill agen Anda. Untuk penulisan dokumen umum, cukup salin folder `skills/gada-wisesa/`.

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

Tidak perlu. Menulis dokumen di ChatGPT, Claude.ai, maupun agen coding tidak membutuhkan Node.js sama sekali. Node.js 18+ hanya diperlukan apabila Anda menjalankan skrip gambar lokal (`gada-viz-annotate` atau `gada-viz-diagram`).

### Kenapa skill belum aktif setelah disalin?

Mulai sesi percakapan baru agar aplikasi memindai ulang daftar skill. Anda juga dapat menyebut nama skill secara langsung di awal perintah, misalnya *"Gunakan skill `gada-wisesa`..."*.

### Bisakah chat web menjalankan skrip lokal?

Tidak. Di ChatGPT dan Claude.ai versi web, pemakaian cukup mengandalkan `gada-wisesa` untuk menulis teks, tabel, dan diagram Mermaid biasa. Skrip lokal untuk merender gambar hanya berjalan di agen coding.

### Kenapa skill dokumentasi produk tidak aktif?

Skill dokumentasi produk (`gada-doc-*`) memang dirancang hanya aktif ketika Anda meminta dokumen jenis tersebut. Dengan begitu, penulisan laporan, kajian, atau artikel sehari-hari tetap ringan dan langsung ditangani `gada-wisesa`.

### Bagaimana jika skrip terminal mengalami galat?

Panduan penanganan galat untuk skrip lokal tersedia pada tabel [Pemecahan Masalah Skrip Lokal](README.md#63-pemecahan-masalah-skrip-lokal).
