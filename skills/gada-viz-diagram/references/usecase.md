# Diagram UML *Use Case*

Diagram UML 2.5 *use case* ditulis dalam format UCX v1 XML (`annotation.xml`) dan dirender oleh `use2case` dengan tema bawaan `blue`. Skema lengkap seluruh tag, atribut, dan kode galat UCX tersedia pada *file* `use2case/SCHEMA.md` di direktori `npm root -g`. Baca skema tersebut bila membutuhkan `include`, `extend`, `generalization`, atau catatan tambahan.

---

## 1. Struktur Sumber

Mulai dari *file* contoh [usecase.xml](../examples/usecase.xml):

```xml
<diagram title="Manajemen Penagihan">
  <actor id="pelanggan" name="Pelanggan" side="left"/>
  <actor id="staf_keuangan" name="Staf Keuangan" side="left"/>
  <actor id="approver" name="Approver Keuangan" side="left"/>
  <actor id="actor_sistem" name="Sistem" kind="system" side="right"/>

  <subject id="sistem" name="Sistem Penagihan">
    <usecase id="uc1" name="Pembuatan Tagihan"/>
    <usecase id="uc2" name="Verifikasi Tagihan"/>
    <usecase id="uc3" name="Persetujuan Pembayaran"/>
    <usecase id="uc4" name="Pengiriman Notifikasi Pembayaran"/>
  </subject>

  <association from="pelanggan" to="uc1"/>
  <association from="staf_keuangan" to="uc2"/>
  <association from="approver" to="uc3"/>
  <association from="actor_sistem" to="uc4"/>
</diagram>
```

Perhatikan kaidah penulisan berikut:

* Atribut `title` memuat nama modul, objek, atau kapabilitas yang digambarkan.
* Batas sistem wajib dinyatakan dengan `<subject id="..." name="...">` yang memiliki `id` dan `name` tidak kosong, misalnya `Sistem` atau nama aplikasi terkait.
* Seluruh aktor manusia ditempatkan di sisi kiri (`side="left"`). Aktor otomatis sistem atau layanan eksternal ditempatkan di sisi kanan (`kind="system" side="right"`) dengan `id` yang tidak bentrok dengan `id` elemen `<subject>` (contoh: `actor_sistem`).
* Setiap elemen `<usecase>` mewakili satu fungsi utama dengan pengenal berurutan (`uc1`, `uc2`, dan seterusnya) dan nama yang konsisten dengan daftar fungsi dokumen.
* Hubungkan `actor_sistem` hanya pada fungsi yang dijalankan secara otomatis oleh sistem tanpa pemicu langsung manusia.
* Tambahkan relasi `include` atau `extend` hanya apabila dokumen sumber menyatakan secara eksplisit bahwa satu fungsi selalu atau secara opsional memanggil fungsi lain.
* Setiap *use case* wajib memiliki minimal satu asosiasi agar tidak memicu peringatan `W16` dari `use2case` (yang dihitung sebagai temuan `LINT`).

---

## 2. Konsistensi Nama Peran

Gunakan daftar peran resmi dari repositori atau glosarium proyek secara konsisten. Nama aktor pada diagram *use case* harus sama persis dengan nama *lane* pada diagram BPMN dan nama peran pada tabel tanggung jawab di dokumen.

---

## 3. Daftar Periksa Visual

Periksa setiap PNG *preview* untuk memastikan kondisi berikut:

1. Seluruh aktor manusia berada di sisi kiri, sedangkan aktor sistem atau layanan eksternal berada di sisi kanan.
2. Setiap fungsi tampil tepat satu kali dan seluruhnya terhubung minimal ke satu aktor.
3. Garis asosiasi tidak memotong oval *use case* lain. Jika muncul peringatan `W19` karena tata letak padat, atur ulang urutan deklarasi aktor atau asosiasi.
4. Seluruh nama fungsi terbaca rapi di dalam oval tanpa terpotong.

---

## 4. Keselarasan dengan Halaman Dokumen

Apabila halaman dokumen menyertakan tabel spesifikasi *use case* (memuat baris nama, aktor, deskripsi, pemicu, prakondisi, pascakondisi, alur normal, alur alternatif, dan pengecualian), pastikan daftar aktor dan nama fungsi pada tabel cocok persis dengan diagram.
