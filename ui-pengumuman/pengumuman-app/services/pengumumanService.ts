import apiClient from '@/lib/apiClient'
import type {
    PengumumanListResponse,
    PengumumanResponse,
    Pengumuman,
    CreatePengumumanPayload,
    UpdatePengumumanPayload,
} from '@/types/api'

export const pengumumanService = {
    async getAll(): Promise<Pengumuman[]> {
        const response = await apiClient.get<PengumumanListResponse>('/pengumuman')
        return response.data.data
    },

    async getById(id: number): Promise<Pengumuman> {
        const response = await apiClient.get<PengumumanResponse>(`/pengumuman/${id}`)
        return response.data.data
    },

    async create(data: CreatePengumumanPayload, picture?: File): Promise<Pengumuman> {
        const formData = new FormData()
        formData.append('judul', data.judul)
        formData.append('isi', data.isi)
        if (data.kategori) formData.append('kategori', data.kategori)
        if (data.tanggal_publish) formData.append('tanggal_publish', data.tanggal_publish)
        formData.append('is_active', data.is_active ? '1' : '0')
        if (picture) formData.append('picture', picture)

        const response = await apiClient.post<PengumumanResponse>('/pengumuman', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        })
        return response.data.data
    },

    async update(id: number, data: UpdatePengumumanPayload, picture?: File): Promise<Pengumuman> {
        const formData = new FormData()
        formData.append('_method', 'PUT')
        if (data.judul) formData.append('judul', data.judul)
        if (data.isi) formData.append('isi', data.isi)
        if (data.kategori !== undefined) formData.append('kategori', data.kategori || '')
        if (data.tanggal_publish !== undefined) formData.append('tanggal_publish', data.tanggal_publish || '')
        if (data.is_active !== undefined) formData.append('is_active', data.is_active ? '1' : '0')
        if (picture) formData.append('picture', picture)

        const response = await apiClient.post<PengumumanResponse>(`/pengumuman/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        })
        return response.data.data
    },

    async delete(id: number): Promise<void> {
        await apiClient.delete(`/pengumuman/${id}`)
    },
}
