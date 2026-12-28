<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Ekstrakurikuler extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'ekstrakurikuler';

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'category_id',
        'name',
        'tagline',
        'advisor_name',
        'advisor_photo_url',
        'about_text',
        'benefits',
        'whatsapp_url',
        'schedule_time',
        'venue',
        'member_count',
        'thumbnail_url',
        'is_active',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'member_count' => 'integer',
        'benefits' => 'array',
        'is_active' => 'boolean',
    ];

    /**
     * Kategori yang menaungi ekstrakurikuler ini.
     */
    public function kategori(): BelongsTo
    {
        return $this->belongsTo(KategoriEkstrakurikuler::class, 'category_id');
    }
}
