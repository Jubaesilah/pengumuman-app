<?php

namespace App\Http\Controllers;

use App\Models\Pengumuman;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class PengumumanController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $pengumumans = Pengumuman::orderBy('created_at', 'desc')->get();
        
        return response()->json([
            'success' => true,
            'data' => $pengumumans
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'isi' => 'required|string',
            'kategori' => 'nullable|string|max:100',
            'tanggal_publish' => 'nullable|date',
            'is_active' => 'boolean',
            'picture' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        // Handle image upload
        if ($request->hasFile('picture')) {
            $file = $request->file('picture');
            $filename = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
            $file->storeAs('assets', $filename, 'public');
            $validated['picture_path'] = '/storage/assets/' . $filename;
        }

        unset($validated['picture']);
        $pengumuman = Pengumuman::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Pengumuman berhasil dibuat',
            'data' => $pengumuman
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Pengumuman $pengumuman): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $pengumuman
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Pengumuman $pengumuman): JsonResponse
    {
        $validated = $request->validate([
            'judul' => 'sometimes|required|string|max:255',
            'isi' => 'sometimes|required|string',
            'kategori' => 'nullable|string|max:100',
            'tanggal_publish' => 'nullable|date',
            'is_active' => 'boolean',
            'picture' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        // Handle image upload
        if ($request->hasFile('picture')) {
            // Delete old image if exists
            if ($pengumuman->picture_path) {
                $oldPath = str_replace('/storage/', '', $pengumuman->picture_path);
                \Illuminate\Support\Facades\Storage::disk('public')->delete($oldPath);
            }
            
            $file = $request->file('picture');
            $filename = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
            $file->storeAs('assets', $filename, 'public');
            $validated['picture_path'] = '/storage/assets/' . $filename;
        }

        unset($validated['picture']);
        $pengumuman->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Pengumuman berhasil diupdate',
            'data' => $pengumuman
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Pengumuman $pengumuman): JsonResponse
    {
        $pengumuman->delete();

        return response()->json([
            'success' => true,
            'message' => 'Pengumuman berhasil dihapus'
        ]);
    }
}
