<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;

use Illuminate\Database\Eloquent\Model;

class Recurso extends Model
{
    use HasFactory;
    protected $table = 'recursos';
    protected $fillable = [ 'titulo', 'categoria', 'nivel_educativo', 'tipo_recurso', 'descripcion_corta', 'archivo', ];
}
