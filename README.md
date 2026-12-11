# RuangAksi — Website Pendaftaran Anggota Organisasi Mahasiswa

## Tujuan
Memperkenalkan organisasi mahasiswa dan memudahkan calon anggota mengisi formulir pendaftaran secara digital.

## Fitur
- Halaman utama berisi profil, tujuan, dan informasi kegiatan.
- Formulir nama lengkap, NIM, email, program studi, dan alasan bergabung.
- Validasi seluruh kolom wajib serta format email.
- Notifikasi pendaftaran berhasil atau kesalahan input.
- Data pendaftar demo tampil pada halaman dan tersimpan di `localStorage`.
- Data demo dapat dihapus.
- Desain responsif untuk desktop, tablet, dan smartphone.

## Teknologi
- HTML5: struktur semantik halaman dan formulir.
- CSS3: desain, tata letak, dan media query responsif.
- JavaScript: validasi, notifikasi, navigasi, dan pengelolaan data.
- localStorage: penyimpanan data demo di browser.

## Struktur File
- `index.html` — halaman website.
- `style.css` — desain dan responsivitas.
- `script.js` — validasi dan interaksi.
- `README.md` — dokumentasi proyek.
- `WIREFRAME.md` — rancangan struktur halaman.


## Pengujian
1. Form kosong: pesan wajib isi muncul.
2. Format email salah: pesan format email muncul.
3. Semua data benar dan kotak persetujuan dicentang: notifikasi berhasil muncul dan data masuk ke daftar.
4. Refresh browser: data demo tetap ada karena disimpan di localStorage.
5. Tombol hapus: data terpilih dihapus.
6. Layar kecil: navigasi menjadi menu dan konten tersusun satu kolom.


## Catatan Penting
Ini merupakan prototipe front-end untuk demonstrasi tugas. Data disimpan hanya pada browser/perangkat yang digunakan dan tidak dikirim ke panitia atau database pusat. Untuk penggunaan nyata, diperlukan backend/database yang aman, kontrol akses panitia, dan perlindungan data pribadi. Jangan gunakan data pribadi sungguhan pada demo publik ini.
