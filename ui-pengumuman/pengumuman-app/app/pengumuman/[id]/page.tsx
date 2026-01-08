'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { pengumumanService } from '@/services/pengumumanService'
import type { Pengumuman } from '@/types/api'
import Link from 'next/link'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'

export default function PengumumanDetailPage() {
    const params = useParams()
    const [pengumuman, setPengumuman] = useState<Pengumuman | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        if (params.id) {
            fetchPengumuman(Number(params.id))
        }
    }, [params.id])

    const fetchPengumuman = async (id: number) => {
        try {
            setLoading(true)
            const data = await pengumumanService.getById(id)
            setPengumuman(data)
            setError('')
        } catch (err) {
            setError('Gagal memuat pengumuman')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-8">
                <div className="container mx-auto px-4">
                    <Link
                        href="/"
                        className="inline-flex items-center text-white/90 hover:text-white mb-4 transition"
                    >
                        ← Kembali ke Daftar Pengumuman
                    </Link>
                    <h1 className="text-3xl font-bold">Detail Pengumuman</h1>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-8">
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-12 text-gray-600">Memuat pengumuman...</div>
                ) : !pengumuman ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600 mb-4">Pengumuman tidak ditemukan</p>
                        <Link
                            href="/"
                            className="text-purple-600 hover:text-purple-700 font-medium"
                        >
                            Kembali ke Beranda
                        </Link>
                    </div>
                ) : (
                    <div className="bg-white rounded-lg shadow-md p-8 max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">{pengumuman.judul}</h2>

                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6 pb-6 border-b border-gray-200">
                            <span className="flex items-center gap-1">
                                📅 {new Date(pengumuman.created_at).toLocaleDateString('id-ID', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </span>
                            {pengumuman.kategori && (
                                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                                    {pengumuman.kategori}
                                </span>
                            )}
                        </div>

                        {pengumuman.picture_path && (
                            <div className="mb-6">
                                <img
                                    src={`${API_BASE_URL}${pengumuman.picture_path}`}
                                    alt={pengumuman.judul}
                                    className="max-w-full h-auto rounded-lg shadow-sm"
                                />
                            </div>
                        )}

                        <div className="prose prose-lg max-w-none">
                            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                                {pengumuman.isi}
                            </p>
                        </div>

                        {pengumuman.updated_at && pengumuman.updated_at !== pengumuman.created_at && (
                            <div className="mt-8 pt-6 border-t border-gray-200 text-sm text-gray-500">
                                Terakhir diperbarui: {new Date(pengumuman.updated_at).toLocaleDateString('id-ID', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
