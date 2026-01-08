# API Pengumuman Documentation

Base URL: `http://localhost:8000/api`

## Authentication

This API uses **Laravel Sanctum** for token-based authentication. Protected endpoints require a valid bearer token in the Authorization header.

---

## Endpoints

### 🔓 Authentication

#### Login
Get authentication token using email and password.

**Endpoint:** `POST /api/login`  
**Auth Required:** No

**Request Body:**
```json
{
    "email": "admin@example.com",
    "password": "password"
}
```

**Success Response (200):**
```json
{
    "success": true,
    "message": "Login successful",
    "data": {
        "user": {
            "id": 1,
            "name": "Admin",
            "email": "admin@example.com",
            "created_at": "2025-12-20T13:00:00.000000Z",
            "updated_at": "2025-12-20T13:00:00.000000Z"
        },
        "token": "1|abcdefghijklmnopqrstuvwxyz1234567890"
    }
}
```

**Error Response (422):**
```json
{
    "message": "The provided credentials are incorrect.",
    "errors": {
        "email": ["The provided credentials are incorrect."]
    }
}
```

---

#### Logout
Revoke current authentication token.

**Endpoint:** `POST /api/logout`  
**Auth Required:** Yes (Bearer Token)

**Success Response (200):**
```json
{
    "success": true,
    "message": "Logout successful"
}
```

---

### 📢 Pengumuman - Public Endpoints

#### Get All Pengumuman
Retrieve list of all pengumuman.

**Endpoint:** `GET /api/pengumuman`  
**Auth Required:** No

**Success Response (200):**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "judul": "Pengumuman Penting",
            "isi": "Ini adalah isi pengumuman yang sangat penting",
            "kategori": "Umum",
            "tanggal_publish": "2025-12-20",
            "is_active": true,
            "created_at": "2025-12-20T13:00:00.000000Z",
            "updated_at": "2025-12-20T13:00:00.000000Z"
        }
    ]
}
```

---

#### Get Pengumuman by ID
Retrieve specific pengumuman.

**Endpoint:** `GET /api/pengumuman/{id}`  
**Auth Required:** No

**Success Response (200):**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "judul": "Pengumuman Penting",
        "isi": "Ini adalah isi pengumuman yang sangat penting",
        "kategori": "Umum",
        "tanggal_publish": "2025-12-20",
        "is_active": true,
        "created_at": "2025-12-20T13:00:00.000000Z",
        "updated_at": "2025-12-20T13:00:00.000000Z"
    }
}
```

**Error Response (404):**
```json
{
    "message": "No query results for model [App\\Models\\Pengumuman] 999"
}
```

---

### 🔒 Pengumuman - Protected Endpoints

#### Create Pengumuman
Create new pengumuman.

**Endpoint:** `POST /api/pengumuman`  
**Auth Required:** Yes (Bearer Token)

**Request Body:**
```json
{
    "judul": "Pengumuman Baru",
    "isi": "Ini adalah isi pengumuman baru yang dibuat melalui API",
    "kategori": "Umum",
    "tanggal_publish": "2025-12-20",
    "is_active": true
}
```

**Validation Rules:**
- `judul`: required, string, max 255 characters
- `isi`: required, string
- `kategori`: optional, string, max 100 characters
- `tanggal_publish`: optional, valid date
- `is_active`: optional, boolean

**Success Response (201):**
```json
{
    "success": true,
    "message": "Pengumuman berhasil dibuat",
    "data": {
        "id": 1,
        "judul": "Pengumuman Baru",
        "isi": "Ini adalah isi pengumuman baru",
        "kategori": "Umum",
        "tanggal_publish": "2025-12-20",
        "is_active": true,
        "created_at": "2025-12-20T13:00:00.000000Z",
        "updated_at": "2025-12-20T13:00:00.000000Z"
    }
}
```

**Error Response (401 - Unauthenticated):**
```json
{
    "message": "Unauthenticated."
}
```

**Error Response (422 - Validation Error):**
```json
{
    "message": "The judul field is required. (and 1 more error)",
    "errors": {
        "judul": ["The judul field is required."],
        "isi": ["The isi field is required."]
    }
}
```

---

#### Update Pengumuman
Update existing pengumuman.

**Endpoint:** `PUT /api/pengumuman/{id}` or `PATCH /api/pengumuman/{id}`  
**Auth Required:** Yes (Bearer Token)

**Request Body:**
```json
{
    "judul": "Pengumuman Updated",
    "isi": "Isi pengumuman telah diperbarui",
    "kategori": "Penting",
    "is_active": false
}
```

**Validation Rules:**
- `judul`: optional, string, max 255 characters
- `isi`: optional, string
- `kategori`: optional, string, max 100 characters
- `tanggal_publish`: optional, valid date
- `is_active`: optional, boolean

**Success Response (200):**
```json
{
    "success": true,
    "message": "Pengumuman berhasil diupdate",
    "data": {
        "id": 1,
        "judul": "Pengumuman Updated",
        "isi": "Isi telah diperbarui",
        "kategori": "Penting",
        "tanggal_publish": null,
        "is_active": false,
        "created_at": "2025-12-20T13:00:00.000000Z",
        "updated_at": "2025-12-20T14:00:00.000000Z"
    }
}
```

---

#### Delete Pengumuman
Delete pengumuman.

**Endpoint:** `DELETE /api/pengumuman/{id}`  
**Auth Required:** Yes (Bearer Token)

**Success Response (200):**
```json
{
    "success": true,
    "message": "Pengumuman berhasil dihapus"
}
```

---

## How to Use

### 1. Import Postman Collection

Import the `postman-collection.json` file into Postman to get all endpoints pre-configured.

### 2. Set Environment Variables

Create a Postman environment with:
- `base_url`: `http://localhost:8000`
- `auth_token`: (will be set automatically after login)

### 3. Authentication Flow

1. Call **Login** endpoint with valid credentials
2. The `auth_token` will be automatically saved to environment
3. Protected endpoints will automatically use this token
4. Call **Logout** when done to revoke the token

### 4. Manual Authorization Header

If not using the collection, add this header to protected endpoints:

```
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## Error Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created successfully |
| 401 | Unauthenticated - missing or invalid token |
| 404 | Resource not found |
| 422 | Validation error - check request body |

---

## Notes

- All requests should include `Content-Type: application/json` header
- All requests should include `Accept: application/json` header
- Tokens are long-lived and must be manually revoked via logout
- Public GET endpoints can be accessed without authentication
- All POST/PUT/PATCH/DELETE operations require authentication
