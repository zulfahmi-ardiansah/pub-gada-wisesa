# Diagram Proses BPMN 2.0

Diagram BPMN 2.0 ditulis dalam format XML dengan koordinat *diagram interchange* (`bpmndi`) dan dirender oleh `bpmn-to-image`. Suatu domain atau modul umumnya memiliki satu diagram **Level 0** yang memetakan seluruh proses tingkat tinggi sebagai kotak `subProcess`, lalu satu diagram **detail** per proses dengan *swimlane* untuk setiap peran.

---

## 1. *Pool*, *Lane*, dan Kode Langkah

| Level | Nama *Pool* (`<bpmn:participant name>`) | *Lane* | Elemen Aktivitas | Penamaan Aktivitas |
| :--- | :--- | :--- | :--- | :--- |
| Level 0 | `<Nama Domain/Modul> (Level 0)` | Opsional (gunakan hanya bila ada jalur terpisah, misalnya `Jalur Reguler` dan `Jalur Ekspres`) | `<bpmn:subProcess>` (bertanda `+`) | `P.<N> <Nama Proses>`, misalnya `P.1 Penagihan Berkala` |
| Detail | `P.<N> <Nama Proses>` atau `<Nama Proses>` | Satu *lane* per peran sesuai daftar peran proyek | `userTask`, `serviceTask`, `manualTask` | `P.<N>.<n> <Nama Langkah>` bila memakai kode, atau `<Nama Langkah>` |

Apabila judul *pool* memakai awalan `P.<N>` atau bendera `--strict-codes` diaktifkan, setiap aktivitas pada diagram detail wajib menyertakan kode langkah `P.<N>.<n>` tanpa tanda kurung siku, termasuk langkah otomatis sistem. Pastikan setiap kode di diagram cocok persis dengan judul subbab pada dokumen (contoh: `### P.2.1 Verifikasi Dokumen`).

Pilih jenis aktivitas menurut pelakunya:

| Elemen | Ikon | Penggunaan |
| :--- | :--- | :--- |
| `<bpmn:userTask>` | Orang di pojok kiri atas | Aktivitas peran manusia melalui antarmuka sistem |
| `<bpmn:serviceTask>` | Roda gigi di pojok kiri atas | Aktivitas otomatis sistem seperti perubahan status, pengiriman notifikasi, sinkronisasi data, atau pencatatan jurnal |
| `<bpmn:manualTask>` | Tangan di pojok kiri atas | Pekerjaan manual yang dilakukan sepenuhnya di luar sistem |
| `<bpmn:subProcess>` | Tanda `+` di tengah bawah | Kotak proses pada Level 0, atau subproses pendukung yang dipanggil ulang |

Setiap aktivitas wajib memakai salah satu tipe di atas. Penggunaan `<bpmn:task>` polos tanpa tipe akan memicu galat `LINT`.

---

## 2. *Event* dan *Gateway*

| Situasi | Elemen | Aturan |
| :--- | :--- | :--- |
| Serah terima ke proses atau modul lain | `<bpmn:intermediateThrowEvent>` dengan `<bpmn:linkEventDefinition>` | Label cukup menyebut tujuan (`P.4 Manajemen Kontrak`), diletakkan di kanan simbol, dan tidak boleh memiliki panah keluar |
| Alur benar-benar selesai, ditolak, atau dibatalkan | `<bpmn:endEvent>` | Diberi nama kondisi akhir (`Pembayaran Selesai`), bukan nama modul tujuan |
| Pengiriman pesan sebagai tindakan terakhir | `<bpmn:endEvent>` dengan `<bpmn:messageEventDefinition>` | Menutup cabang alur |
| Pengambilan keputusan atau verifikasi | Aktivitas bernomor diikuti `<bpmn:exclusiveGateway>` | Aktivitas memuat proses pemeriksaan, sedangkan *gateway* hanya berisi pertanyaan tanpa kode yang diakhiri tanda `?` (contoh: `Dokumen Lengkap?`) |
| Akhir setiap cabang | Tepat satu ujung | Setiap cabang berakhir pada satu *end event* atau satu *link event* |

Label cabang pada `<bpmn:sequenceFlow name>` ditulis singkat sesuai hasil keputusan seperti `Setuju`, `Revisi`, `Tolak`, `Batal`, `Ya`, `Tidak`, atau `Terdaftar`.

---

## 3. Palet Warna

Setiap bentuk *event*, aktivitas, dan *gateway* wajib mencantumkan warna pada kedua pasangan atribut (`bioc:*` dan `color:*`) agar tampil seragam di bpmn.io maupun Camunda Modeler:

```xml
<bpmndi:BPMNShape id="S_T21" bpmnElement="T_P21" bioc:stroke="#0D4372" bioc:fill="#BBDEFB" color:background-color="#BBDEFB" color:border-color="#0D4372">
```

| Bentuk | `fill` / `background-color` | `stroke` / `border-color` |
| :--- | :---: | :---: |
| *Start event* | `#C8E6C9` | `#205022` |
| `userTask`, `serviceTask`, `manualTask`, `subProcess` | `#BBDEFB` | `#0D4372` |
| *Gateway*, *intermediate event*, dan *link event* | `#FFE0B2` | `#6B3C00` |
| *End event* | `#FFCDD2` | `#831311` |
| `subProcess` bersama yang dipanggil lintas proses | `#EDE7F6` | `#5E35B1` |

Elemen akar `<bpmn:definitions>` mendeklarasikan `xmlns:bioc="http://bpmn.io/schema/bpmn/biocolor/1.0"` dan `xmlns:color="http://www.omg.org/spec/BPMN/non-normative/color/1.0"` seperti pada *File* contoh. *Pool* dan *lane* dibiarkan tanpa warna latar.

---

## 4. Ukuran Minimum Elemen

| Elemen | Ukuran (px) | Catatan |
| :--- | :---: | :--- |
| `subProcess` | Minimal 156 x 86 | Tambahan tinggi menjaga teks tidak menabrak ikon `+` |
| `userTask`, `serviceTask`, `manualTask` | Minimal 156 x 80 | Lebarkan ke 180 hingga 200 px jika label mencapai tiga baris atau menyentuh ikon |
| *Start*, *end*, dan *link event* | Tepat 36 x 36 | Label maksimal dua baris |
| *Gateway* | Tepat 50 x 50 | Label pertanyaan singkat |

---

## 5. Kaidah Koordinat dan Tata Letak

Susun koordinat `bpmndi` di atas kisi yang rapi seperti pada *File* contoh:

* Letakkan *pool* pada `x=160, y=60`. Kolom judul *pool* selebar 30 px sehingga seluruh *lane* dimulai pada `x=190` dengan lebar seragam dan tersusun vertikal tanpa celah. Tinggi *pool* sama dengan jumlah tinggi seluruh *lane*.
* Tempatkan baris utama tiap *lane* pada satu garis sumbu horizontal (`row`): *event* 36 px di `y = row - 18`, tugas 80 px di `y = row - 40`, dan *gateway* 50 px di `y = row - 25`. Titik belok panah lurus mengikuti `y` yang sama.
* Letakkan *start event* pertama sekitar 40 hingga 50 px di kanan tepi kiri *lane* (`x â‰ˆ 242`), dan sisakan sekitar 40 px di sisi kanan elemen atau label paling ujung.
* Berikan ruang bebas minimal 20 px antara bentuk, label, atau panah balik terhadap batas atas maupun bawah *lane*. Pastikan tinggi *lane* cukup menampung teks nama peran vertikal.
* Beri jarak vertikal minimal 40 px antarkotak yang bertumpuk.
* Seluruh garis penghubung (*edge*) dibuat ortogonal (hanya segmen horizontal dan vertikal) mulai dan berakhir di titik tengah sisi bentuk. Perpindahan antar-*lane* keluar dari sisi atas atau bawah kotak lalu masuk ke sisi atas atau bawah kotak tujuan.
* Setiap cabang dari *gateway* keluar dari sisi yang berbeda (atas, kanan, bawah), bukan dua panah dari satu titik yang sama. Panah balik (`Revisi`) dialirkan di ruang kosong tepi bawah *lane* tanpa memotong kotak atau teks.
* Letakkan label di area kosong: label *event* di bawah simbol (atau di kanan untuk ujung kanan diagram), label *gateway* di sisi bebas cabang, dan label panah sejajar segmennya dengan lebar cukup agar tampil satu baris.

---

## 6. Daftar Periksa Visual

Periksa setiap PNG *preview* untuk memastikan kondisi berikut:

1. Tidak ada teks yang bertumpuk dengan teks lain, ikon, garis panah, atau batas *lane*, dan tidak ada label terpotong.
2. Tidak ada panah bersilangan; seluruh panah ortogonal dan menempel tepat pada tepi bentuk.
3. Setiap cabang berhenti tepat pada satu *end event* atau *link event*, dan *link event* tidak memiliki panah keluar.
4. Tinggi setiap *lane* cukup untuk nama peran vertikal beserta ruang atas dan bawah.
5. Seluruh warna sesuai palet dan setiap aktivitas menampilkan ikon tipenya.
