<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AlbumGaleri extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'album_galeri';

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'news_id',
        'title',
        'category',
        'description',
        'cover_image',
        'event_date',
        'is_featured',
        'is_published',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'news_id' => 'integer',
        'event_date' => 'date',
        'is_featured' => 'boolean',
        'is_published' => 'boolean',
    ];

    /**
     * Relasi ke foto-foto dalam album.
     */
    public function fotos(): HasMany
    {
        return $this->hasMany(FotoGaleri::class, 'album_id')
            ->orderBy('sort_order')
            ->orderBy('id');
    }

    /**
     * Relasi opsional ke artikel berita terkait.
     */
    public function berita(): BelongsTo
    {
        return $this->belongsTo(Berita::class, 'news_id');
    }
}
