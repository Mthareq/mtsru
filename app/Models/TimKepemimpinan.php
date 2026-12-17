<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TimKepemimpinan extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'tim_kepemimpinan';

    /**
     * Tabel tim_kepemimpinan hanya memiliki kolom updated_at.
     */
    public const CREATED_AT = null;

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'role_title',
        'full_name',
        'bio',
        'email',
        'photo_url',
        'is_principal',
        'sort_order',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_principal' => 'boolean',
        'sort_order' => 'integer',
        'updated_at' => 'datetime',
    ];
}
