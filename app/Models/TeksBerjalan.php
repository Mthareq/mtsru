<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TeksBerjalan extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'teks_berjalan';

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'content',
        'link_url',
        'sort_order',
        'is_active',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_active' => 'boolean',
    ];
}
