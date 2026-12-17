<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JalurPpdb extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'jalur_ppdb';

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'academic_year',
        'track_code',
        'tab_title',
        'sub_label',
        'summary',
        'cover_image',
        'pdf_file_url',
        'flipbook_url',
        'portal_url',
        'is_open',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_open' => 'boolean',
    ];
}
