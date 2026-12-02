const bcrypt = require('bcrypt');
const pool = require('./config/database');

async function seed() {
    try {
        const passwordSiswa1 = await bcrypt.hash('siswa123', 10);
        const passwordSiswa2 = await bcrypt.hash('siswa123', 10);
        const passwordPetugas = await bcrypt.hash('petugas123', 10);

        const users = [
            ['Budi Santoso (Dummy)', 'budi_xi', passwordSiswa1, 'siswa', 'XI RPL 1'],
            ['Siti Aminah (Dummy)', 'siti_xi', passwordSiswa2, 'siswa', 'XI RPL 2'],
            ['Ibu Ratna BK (Dummy)', 'petugas_bk', passwordPetugas, 'petugas', null]
        ];

        for (const u of users) {
            await pool.execute(
                `INSERT INTO users (nama, username, password, role, kelas) 
                 VALUES (?, ?, ?, ?, ?) 
                 ON DUPLICATE KEY UPDATE nama = VALUES(nama)`,
                u
            );
        }

        console.log('Seed berhasil dijalankan!');
        process.exit(0);
    } catch (error) {
        console.error('Gagal melakukan seed:', error);
        process.exit(1);
    }
}

seed();