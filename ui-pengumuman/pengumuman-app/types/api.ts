export interface User {
    id: number
    name: string
    email: string
    email_verified_at: string | null
    created_at: string
    updated_at: string
}

export interface Pengumuman {
    id: number
    judul: string
    isi: string
    kategori: string | null
    tanggal_publish: string | null
    is_active: boolean | null
    picture_path: string | null
    created_at: string
    updated_at: string
}

export interface LoginResponse {
    success: boolean
    message: string
    data: {
        user: User
        token: string
    }
}

export interface PengumumanListResponse {
    success: boolean
    data: Pengumuman[]
}

export interface PengumumanResponse {
    success: boolean
    data: Pengumuman
    message?: string
}

export interface CreatePengumumanPayload {
    judul: string
    isi: string
    kategori?: string | null
    tanggal_publish?: string | null
    is_active?: boolean
}

export interface UpdatePengumumanPayload extends Partial<CreatePengumumanPayload> { }
