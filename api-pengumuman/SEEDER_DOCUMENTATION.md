# Database Seeders

## User Seeder

Seeder untuk membuat user-user test di database.

### Users yang dibuat:

| Name | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | password |
| Test User | test@example.com | password |
| Demo User | demo@example.com | password |

### Cara menjalankan:

#### Jalankan hanya UserSeeder:
```bash
docker exec api-pengumuman-app php artisan db:seed --class=UserSeeder
```

#### Jalankan semua seeders (via DatabaseSeeder):
```bash
docker exec api-pengumuman-app php artisan db:seed
```

#### Jalankan fresh migration + seeder:
```bash
docker exec api-pengumuman-app php artisan migrate:fresh --seed
```

### Catatan:

- Seeder menggunakan `updateOrCreate()` sehingga bisa dijalankan berulang kali tanpa error
- Semua user sudah di-verify (`email_verified_at` sudah di-set)
- Password di-hash menggunakan bcrypt
- Password default untuk semua user adalah `password`

### Testing Login:

Setelah seeder dijalankan, Anda bisa login menggunakan salah satu akun di atas:

```bash
POST /api/login
{
  "email": "admin@example.com",
  "password": "password"
}
```
