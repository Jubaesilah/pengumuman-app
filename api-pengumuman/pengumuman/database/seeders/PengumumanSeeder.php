<?php

namespace Database\Seeders;

use App\Models\Pengumuman;
use Illuminate\Database\Seeder;

class PengumumanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Pengumuman::create([
            'judul' => 'Pengumuman Libur Tahun Baru',
            'isi' => 'Diberitahukan kepada seluruh siswa bahwa libur tahun baru dimulai tanggal 31 Desember 2025 sampai 2 Januari 2026.',
            'kategori' => 'Umum',
            'tanggal_publish' => now(),
            'is_active' => true,
        ]);

        Pengumuman::create([
            'judul' => 'Pendaftaran Ekstrakurikuler',
            'isi' => 'Pendaftaran ekstrakurikuler semester genap dibuka mulai tanggal 5 Januari 2026. Silakan daftar melalui TU.',
            'kategori' => 'Akademik',
            'tanggal_publish' => now(),
            'is_active' => true,
        ]);

        Pengumuman::create([
            'judul' => 'Jadwal Ujian Akhir Semester',
            'isi' => 'Ujian akhir semester akan dilaksanakan pada minggu kedua bulan Januari 2026. Jadwal lengkap akan diumumkan kemudian.',
            'kategori' => 'Akademik',
            'tanggal_publish' => now(),
            'is_active' => true,
        ]);
    }
}
