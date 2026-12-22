<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TautanNavigasi extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'tautan_navigasi';

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'placement',
        'label',
        'url',
        'open_in_new_tab',
        'sort_order',
        'is_active',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'open_in_new_tab' => 'boolean',
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];
}
