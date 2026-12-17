<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PilarKeunggulan extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'pilar_keunggulan';

    /**
     * Tabel pilar_keunggulan hanya memiliki kolom updated_at.
     */
    public const CREATED_AT = null;

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'icon_name',
        'title',
        'description',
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
