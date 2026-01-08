'use client'

import { useEffect, useState } from 'react'
import { pengumumanService } from '@/services/pengumumanService'
import type { Pengumuman, CreatePengumumanPayload } from '@/types/api'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'

export default function AdminPengumumanPage() {
    const [pengumumans, setPengumumans] = useState<Pengumuman[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [imagePreview, setImagePreview] = useState<string | null>(null)
    const [formData, setFormData] = useState<CreatePengumumanPayload>({
        judul: '',
        isi: '',
        kategori: '',
        tanggal_publish: '',
        is_active: true,
    })

    useEffect(() => {
        fetchPengumumans()
    }, [])

    const fetchPengumumans = async () => {
        try {
            setLoading(true)
            const data = await pengumumanService.getAll()
            setPengumumans(data)
            setError('')
        } catch (err) {
            setError('Gagal memuat pengumuman')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setSelectedFile(file)
            const reader = new FileReader()
            reader.onloadend = () => {
                setImagePreview(reader.result as string)
            }
            reader.readAsDataURL(file)
        } else {
            setSelectedFile(null)
            setImagePreview(null)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const newPengumuman = await pengumumanService.create(formData, selectedFile || undefined)
            setPengumumans([newPengumuman, ...pengumumans])
            setShowForm(false)
            setFormData({ judul: '', isi: '', kategori: '', tanggal_publish: '', is_active: true })
            setSelectedFile(null)
            setImagePreview(null)
            setError('')
        } catch (err: any) {
            const errorMsg = err.response?.data?.message || 'Gagal membuat pengumuman'
            setError(errorMsg)
        }
    }

    const handleDelete = async (id: number) => {
        if (!confirm('Yakin ingin menghapus pengumuman ini?')) return

        try {
            await pengumumanService.delete(id)
            setPengumumans(pengumumans.filter(p => p.id !== id))
        } catch (err) {
            setError('Gagal menghapus pengumuman')
        }
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-black">Kelola Pengumuman</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className={`px-6 py-3 rounded-lg font-semibold transition ${showForm
                        ? 'bg-red-500 hover:bg-red-600 text-white'
                        : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white'
                        }`}
                >
                    {showForm ? '✕ Batal' : '+ Buat Pengumuman Baru'}
                </button>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                    {error}
                </div>
            )}

            {showForm && (
                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                    <h3 className="text-2xl font-bold mb-6 text-black">Buat Pengumuman Baru</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="block text-black font-medium mb-2">Judul *</label>
                            <input
                                type="text"
                                value={formData.judul}
                                onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                                required
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-black bg-white"
                                placeholder="Masukkan judul pengumuman"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-black font-medium mb-2">Isi Pengumuman *</label>
                            <textarea
                                value={formData.isi}
                                onChange={(e) => setFormData({ ...formData, isi: e.target.value })}
                                required
                                rows={5}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-black bg-white"
                                placeholder="Masukkan isi pengumuman"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-black font-medium mb-2">Gambar</label>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/jpg,image/gif,image/webp"
                                onChange={handleFileChange}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-black bg-white"
                            />
                            {imagePreview && (
                                <div className="mt-3">
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        className="max-w-xs max-h-48 object-cover rounded-lg border"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => { setSelectedFile(null); setImagePreview(null); }}
                                        className="mt-2 text-red-600 hover:text-red-700 text-sm"
                                    >
                                        ✕ Hapus gambar
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-black font-medium mb-2">Kategori</label>
                                <input
                                    type="text"
                                    value={formData.kategori || ''}
                                    onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-black bg-white"
                                    placeholder="Misal: Umum, Penting"
                                />
                            </div>

                            <div>
                                <label className="block text-black font-medium mb-2">Tanggal Publish</label>
                                <input
                                    type="date"
                                    value={formData.tanggal_publish || ''}
                                    onChange={(e) => setFormData({ ...formData, tanggal_publish: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-black bg-white"
                                />
                            </div>
                        </div>

                        <div className="mb-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.is_active}
                                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                                    className="w-4 h-4"
                                />
                                <span className="text-black">Aktifkan pengumuman</span>
                            </label>
                        </div>

                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="px-6 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-medium transition"
                            >
                                Simpan Pengumuman
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {loading ? (
                <div className="text-center py-12 text-black">Memuat pengumuman...</div>
            ) : pengumumans.length === 0 ? (
                <div className="text-center py-12 text-black">Belum ada pengumuman</div>
            ) : (
                <div className="grid gap-6">
                    {pengumumans.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-black mb-2">{item.judul}</h3>
                                    <div className="flex gap-4 text-sm text-black">
                                        <span>📅 {new Date(item.created_at).toLocaleDateString('id-ID')}</span>
                                        {item.kategori && <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">{item.kategori}</span>}
                                        <span className={`px-3 py-1 rounded-full ${item.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                                            {item.is_active ? 'Aktif' : 'Nonaktif'}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="text-red-600 hover:text-red-700 font-medium"
                                >
                                    🗑️ Hapus
                                </button>
                            </div>
                            {item.picture_path && (
                                <div className="mb-4">
                                    <img
                                        src={`${API_BASE_URL}${item.picture_path}`}
                                        alt={item.judul}
                                        className="max-w-md max-h-64 object-cover rounded-lg"
                                    />
                                </div>
                            )}
                            <p className="text-black leading-relaxed whitespace-pre-wrap">{item.isi}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
