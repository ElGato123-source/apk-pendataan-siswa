# Aplikasi Pendataan Kondisi dan Dukungan Siswa

Aplikasi web berbasis Node.js, Express, dan MySQL dengan arsitektur MVC untuk mendata kondisi tempat tinggal/keluarga siswa secara aman dan privat.

## Cara Menjalankan
1. Import file `skema.sql` ke dalam MySQL.
2. Salin konfigurasi ke file `.env` dan sesuaikan kredensial database.
3. Jalankan `npm install` untuk menginstal dependensi.
4. Jalankan `node seed.js` untuk membuat akun dummy awal.
5. Jalankan `node server.js`, lalu buka `http://localhost:3000`.

## Akun Dummy
- **Siswa 1:** `budi_xi` | Password: `siswa123`
- **Siswa 2:** `siti_xi` | Password: `siswa123`
- **Petugas:** `petugas_bk` | Password: `petugas123`

## Daftar Fitur & Keamanan
- **Autentikasi & Otorisasi:** Password di-hash dengan `bcrypt`. Proteksi route menggunakan middleware `isSiswa` dan `isPetugas`.
- **Isolasi Data Siswa (IDOR Prevention):** Identitas siswa diambil murni dari `req.session.user.id`, bukan dari parameter URL. Kolom `catatan_internal` tidak di-query pada halaman siswa.
- **Audit Log:** Mencatat aktivitas `login`, `lihat`, `ubah`, dan `ekspor` beserta waktu kejadian.
- **Ekspor Laporan:** Petugas dapat mengunduh rekap jumlah pengajuan per status dalam format `.xlsx` tanpa mengekspos identitas siswa.