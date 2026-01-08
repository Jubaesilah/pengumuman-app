<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PengumumanController;
use App\Http\Controllers\AuthController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/', function () {
    return response()->json(['message' => 'welcome']);
});

// Authentication Routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

// Public Pengumuman Routes (GET only)
Route::get('/pengumuman', [PengumumanController::class, 'index']);
Route::get('/pengumuman/{pengumuman}', [PengumumanController::class, 'show']);

// Protected Pengumuman Routes (POST, PUT, DELETE)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/pengumuman', [PengumumanController::class, 'store']);
    Route::put('/pengumuman/{pengumuman}', [PengumumanController::class, 'update']);
    Route::patch('/pengumuman/{pengumuman}', [PengumumanController::class, 'update']);
    Route::delete('/pengumuman/{pengumuman}', [PengumumanController::class, 'destroy']);
});

