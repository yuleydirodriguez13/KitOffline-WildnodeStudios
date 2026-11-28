<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RecursoController;

Route::get('/', function () {
    return view('welcome');
});

   Route::view('/equipo', 'equipo');

// ruta del tablero principal 'dashboard'
Route::get('/dashboard', [RecursoController::class, 'index'])->name('dashboard');