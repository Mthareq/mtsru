<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BagianHalaman extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'bagian_halaman';

    /**
     * Tabel bagian_halaman hanya memiliki kolom updated_at.
     */
    public const CREATED_AT = null;

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'page_slug',
        'section_code',
        'eyebrow',
        'title',
        'highlighted_words',
        'subtitle',
        'banner_image',
        'cta_label',
        'cta_url',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'highlighted_words' => 'array',
        'updated_at' => 'datetime',
    ];
}
