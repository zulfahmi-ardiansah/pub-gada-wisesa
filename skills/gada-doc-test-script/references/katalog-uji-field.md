# Katalog Teknik Uji *Field* dan Daftar Periksa Validasi (`gada-doc-test-script`)

Gunakan katalog berikut sebagai acuan saat menyusun `## Positive Case` dan `## Negative Case` pada User Interface Test. Tetap tuliskan nilai contoh *input* secara konkret di dalam langkah pengujian (bukan kode singkatan) agar dapat langsung dieksekusi oleh penguji.

---

## 1. Katalog 8 Tipe Elemen Uji *Field*

| No | Tipe Elemen | Kasus Positif | Kasus Negatif |
| :---: | :--- | :--- | :--- |
| 1 | *Text input* / *textarea* | Teks normal, panjang minimum dan maksimum (jika ditetapkan), serta tanda baca wajar. | Dikosongkan (jika wajib), hanya spasi, melebihi batas karakter (jika ada), atau tag skrip sederhana (`<script>`). |
| 2 | Angka / nominal / persentase | Nilai valid, batas minimum dan maksimum, serta format desimal sesuai ketentuan. | Dikosongkan (jika wajib), nilai negatif atau nol (jika dilarang), huruf atau simbol, serta melebihi batas maksimum. |
| 3 | *Date picker* / waktu | Tanggal valid sesuai rentang dan tanggal batas (hari ini, awal, atau akhir periode). | Dikosongkan (jika wajib), tanggal lampau (jika dilarang), tanggal akhir lebih awal dari tanggal mulai, atau format tidak valid. |
| 4 | *Dropdown* / *multi-select* | Memilih satu opsi valid, mencari melalui *filter* (jika tersedia), atau memilih beberapa opsi pada *multi-select*. | Tidak memilih opsi apa pun (jika wajib) atau menghapus pilihan lalu menyimpan. |
| 5 | *Checkbox* / *radio* / *toggle* | Menandai dan melepas centang, memilih tiap opsi *radio*, serta memeriksa efek ke elemen terkait (misalnya status *disabled*). | Tidak memilih opsi (jika wajib) atau kombinasi tidak konsisten dengan elemen saling eksklusif. |
| 6 | *Upload file* | *File* berformat valid ukuran normal (`sample_pdf_1MB.pdf`) dan *file* tepat pada batas ukuran (`sample_pdf_limit.pdf`). *(File fisik disiapkan penguji saat eksekusi, tidak disimpan di repositori.)* | Dikosongkan (jika wajib), format dilarang (`sample_exe.exe`), ukuran melebihi batas, atau *file* kosong (0 byte). |
| 7 | Tabel / form dinamis | Menambah baris baru, mengubah isi baris, dan menghapus baris tambahan tanpa merusak baris lain. | Menyimpan dengan baris kosong atau menghapus baris terakhir saat minimal satu baris wajib ada. |
| 8 | *Button* dan dialog konfirmasi | Klik tombol simpan dan konfirmasi memproses data sesuai harapan; klik kembali membatalkan tanpa menyimpan. | Klik ganda cepat pada tombol simpan (cek duplikasi) atau klik simpan saat seluruh *field* wajib kosong. |

---

## 2. Daftar Periksa Validasi Akhir *Test Script*

Pastikan seluruh kriteria berikut lulus sebelum menyerahkan hasil:

- [ ] Ruang lingkup, jenis uji, varian, dan urutan nomor kode telah terverifikasi unik (tidak ada nomor bentrok atau dipakai ulang).
- [ ] Seluruh *file* induk dan *Task* tercatat sinkron pada `00-Index.md` tingkat modul maupun tingkat jenis uji.
- [ ] Seluruh ketidakpastian aturan atau batas validasi tercatat pada `01-Open-Questions.md` (tidak dijadikan asumsi pasti pada kriteria penerimaan).
- [ ] Tidak ada *YAML frontmatter*, seluruh *checklist* `- [ ]` dibiarkan tidak tercentang, dan bebas data sensitif (URL produksi/*staging*, email asli, *password*).
- [ ] Tidak ada rujukan ke *path* folder sumber mentah (`reference/...`) atau kode anotasi gambar (`A1`, `B2`), sementara *anchor link* ke `#test-prerequisite`, `#test-data`, dan tahap `Base Flow` seluruhnya valid.
- [ ] Nama menu, label antarmuka, dan nama peran konsisten lintas dokumen `UI`, `FT`, dan `E2E`.
- [ ] Seluruh prosa mematuhi `gada-wisesa` (kalimat pendek 10–18 kata, bebas pembuka meta *"Dokumen ini..."*, nol *em-dash*, nol daftar definisi kaku, hemat **bold** dan *backtick*).
