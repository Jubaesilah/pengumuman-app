'use client'

import { useEffect, useState } from 'react'
import { pengumumanService } from '@/services/pengumumanService'
import type { Pengumuman } from '@/types/api'
import Link from 'next/link'

export default function HomePage() {
  const [pengumumans, setPengumumans] = useState<Pengumuman[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-2">Sistem Pengumuman</h1>
              <p className="text-lg opacity-90">Platform pengumuman modern dan efisien</p>
            </div>
            <Link
              href="/login"
              className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </div>

      {/* Pengumuman List Section */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Daftar Pengumuman</h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-gray-600">Memuat pengumuman...</div>
        ) : pengumumans.length === 0 ? (
          <div className="text-center py-12 text-gray-600">Belum ada pengumuman</div>
        ) : (
          <div className="grid gap-6">
            {pengumumans.map((item) => (
              <Link key={item.id} href={`/pengumuman/${item.id}`}>
                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{item.judul}</h3>

                  <div className="flex gap-4 text-sm text-gray-600 mb-4">
                    <span>📅 {new Date(item.created_at).toLocaleDateString('id-ID')}</span>
                    {item.kategori && <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">{item.kategori}</span>}
                  </div>

                  <p className="text-gray-700 leading-relaxed line-clamp-3">{item.isi}</p>

                  <span className="inline-block mt-4 text-purple-600 font-medium hover:text-purple-700">
                    Baca selengkapnya →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
