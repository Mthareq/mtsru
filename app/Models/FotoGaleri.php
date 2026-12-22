<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FotoGaleri extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'foto_galeri';

    /**
     * Tabel foto_galeri hanya memiliki kolom created_at.
     */
    public const UPDATED_AT = null;

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'album_id',
        'photo_url',
        'caption',
        'sort_order',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'album_id' => 'integer',
        'sort_order' => 'integer',
        'created_at' => 'datetime',
    ];

    /**
     * Relasi ke album galeri.
     */
    public function album(): BelongsTo
    {
        return $this->belongsTo(AlbumGaleri::class, 'album_id');
    }
}
