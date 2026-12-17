<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MisiMadrasah extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'misi_madrasah';

    /**
     * Tabel misi_madrasah hanya memiliki kolom updated_at.
     */
    public const CREATED_AT = null;

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'mission_text',
        'sort_order',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'sort_order' => 'integer',
        'updated_at' => 'datetime',
    ];
}
