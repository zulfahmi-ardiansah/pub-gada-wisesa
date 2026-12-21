# Kerangka Dokumen UI, Functional, dan End-to-End Test (`gada-doc-test-script`)

Panduan ini menetapkan urutan heading baku (`#` hingga `####`), skema tabel, granularitas subkasus, serta aturan *anchor link* untuk ketiga jenis *test script*.

---

## 1. Aturan *Anchor Link* Lintas Dokumen

* Rujukan ke bagian spesifik pada *file* induk wajib memakai *anchor link*: tautan pada `## Test Prerequisite` menuju `#test-prerequisite`, tautan pada `## Test Data` menuju `#test-data`, dan rujukan tahap `Base Flow` pada varian/cabang E2E (`Test Steps`, `Start Stage`, `Pre-Branch Checkpoint`) menuju *anchor* tahap terkait (`#1-...`, `#2-...`).
* Rujukan umum seperti `Parent` pada tabel `Identity`, `Base Scenario` dan `Base Variant` pada `Branch Point`, `Out of Scope`, `01-Open-Questions.md`, serta rujukan antar-*Task* diarahkan ke puncak *file* tanpa *anchor*.

---

## 2. Kerangka User Interface Test (`UI`)

### Induk Layar (`00-<Nama-Layar>.md`)

1. `# <Code> - <Nama Layar>`
2. `## Identity` berisi tabel `Property | Value` tujuh baris: `Code`, `Test Type`, `Module`, `Feature Group`, `Feature Object`, `Screen`, dan `Priority`.
3. `## Description` berisi tujuan pengujian layar dalam kalimat tunggal pendek, diikuti langsung oleh `### In Scope` dan `### Out of Scope`.
4. `## Screen Elements` berisi subbab per bagian layar (`### <Nama Bagian>`) dengan tabel `No | Elemen | Tipe | Wajib | Keterangan` (isi kolom `Wajib` dengan `-` untuk tombol non-*input*).
5. `## Test Prerequisite` berisi daftar bernomor kondisi awal (*environment*, akun, data master).
6. `## Test Cases` berisi tabel `No | Code | Test Case | Priority` dengan kolom `Test Case` bertautan ke tiap *file* *Task*.

### *Test Case* UI (`<NN>-<Nama-Test-Case>.md`)

1. `# <Code> - <Nama Test Case>`
2. `## Identity` berisi tabel `Property | Value` empat baris: `Code`, `Parent` (bertautan ke induk), `Priority`, dan `Role`.
3. `## Description` berisi tujuan spesifik *test case*.
4. `## Test Prerequisite` menggabungkan tautan `#test-prerequisite` induk dengan langkah navigasi awal ke layar yang diuji.
5. `## Acceptance Criteria` berisi *checklist* `- [ ]` tingkat *Task* (selalu tidak tercentang).
6. `## Positive Case` berisi subkasus bernomor (`### 1. <Nama Kasus>`), masing-masing memuat `#### Test Steps` dan `#### Acceptance Criteria`.
7. `## Negative Case` berisi subkasus bernomor (`### 1. <Nama Kasus>`), masing-masing memuat `#### Test Steps` (mandiri) dan `#### Acceptance Criteria`.

### Granularitas Subkasus *Positive* dan *Negative*

Kelompokkan subkasus per kategori perilaku atau kelas validasi (jangan memecah tiap *field* wajib menjadi subkasus repetitif, tetapi jangan pula menumpuk seluruh jenis validasi berbeda dalam satu subkasus tunggal):

| Jenis Layar | Pengelompokan *Positive Case* | Pengelompokan *Negative Case* |
| :--- | :--- | :--- |
| **Formulir (Tambah/Ubah)** | Pengisian nilai valid beserta penyimpanan, interaksi elemen khusus (*upload*, *checkbox* bersyarat, *subform*), serta pembatalan dialog/formulir (umumnya 2–3 subkasus). | Kolom wajib kosong atau spasi saja (digabung per bagian), format/tipe data tidak valid, batas panjang atau batas *file*, serta interaksi negatif khusus seperti klik ganda cepat (umumnya 2–3 subkasus). |
| **Halaman Daftar (Tabel)** | Tampilan kolom, paginasi/*scroll*, navigasi tombol aksi, pencarian/*filter* valid, serta dialog konfirmasi dan pembatalan status/hapus (umumnya 2–3 subkasus). | Pencarian kata kunci tidak terdaftar dan karakter khusus/tag skrip, serta klik ganda cepat pada dialog aksi destruktif (umumnya 1–2 subkasus). |

---

## 3. Kerangka Functional Test (`FT`)

### Induk Fungsi (`00-<Nama-Fungsi>.md`)

1. `# <Code> - <Nama Fungsi>`
2. `## Identity` berisi tabel `Property | Value` tujuh baris: `Code`, `Test Type`, `Module`, `Feature Group`, `Feature Object`, `Function`, dan `Priority`.
3. `## Description` diikuti `### In Scope` dan `### Out of Scope`.
4. `## Business Rules` berisi tabel `No | Code | Aturan Bisnis` (`AB-01`, `AB-02`, ...).
5. `## Test Prerequisite` berisi daftar bernomor kondisi awal.
6. `## Test Data` berisi tabel `No | Parameter | Nilai Default`.
7. `## Test Cases` berisi tabel `No | Code | Test Case | Type | Priority` (`Positive` atau `Negative`) bertautan ke tiap *Task*.

### *Test Case* FT (`<NN>-<Nama-Test-Case>.md`)

1. `# <Code> - <Nama Test Case>`
2. `## Identity` empat baris (`Code`, `Parent`, `Priority`, `Role`).
3. `## Description` menjelaskan skenario konkret beserta kode aturan bisnis terkait (`AB-01`, ...).
4. `## Test Prerequisite` (bertautan ke `#test-prerequisite` induk + navigasi awal).
5. `## Test Data` *(opsional)* merujuk `#test-data` induk beserta penyesuaian nilainya.
6. `## Acceptance Criteria` (*checklist* `- [ ]`).
7. `## Test Steps` (langkah bernomor konkret).

---

## 4. Kerangka End-to-End Test (`E2E`)

### Induk Skenario (`00-<Nama-Skenario>.md`)

1. `# <Code> - <Nama Skenario>`
2. `## Identity` lima baris (`Code`, `Test Type`, `Module`, `Scenario`, `Priority`).
3. `## Description` diikuti `### In Scope` dan `### Out of Scope`.
4. `## Base Flow` berisi tahapan bernomor (`### 1. <Nama Tahap> (<Peran>)`), masing-masing memiliki `#### Test Steps` dan `#### Checkpoint` (*checklist* `- [ ]`).
5. `## Variant Matrix` berisi tabel pembeda antarvarian (`No | Code | Perbedaan`).
6. `## Test Prerequisite`, `## Test Data` (`No | Parameter | Nilai Default`), dan `## Test Cases` (`No | Code | Test Case | Category | Priority` dengan `Category` bernilai `Variant` atau `Branch`).

### Varian (`<NN>-<Nama-Varian>.md`) dan Cabang (`<A1>-<Nama-Cabang>.md`)

Urutan heading varian: `# <Code> - <Nama Varian>`, `## Identity` (4 baris), `## Description`, `## Test Prerequisite` (`#test-prerequisite`), `## Test Data` (`#test-data`), `## Acceptance Criteria` (dikelompokkan per tahap `### 1. <Nama Tahap>`), dan `## Test Steps` (merujuk *anchor* tiap tahap pada `Base Flow` induk dan hanya menulis parameter varian atau langkah tambahan).

Khusus **skenario cabang (`<A1>-...md`)**, tambahkan `## Branch Point` tepat setelah `## Description` berisi tabel `Property | Value` (`Base Scenario`, `Base Variant`, `Start Stage`, `Branch Action`) diikuti `### Pre-Branch Checkpoint` (*checklist* `- [ ]`).
