<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PostinganInstagram extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'postingan_instagram';

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'thumbnail_url',
        'caption',
        'post_url',
        'sort_order',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'sort_order' => 'integer',
    ];
}
