<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class KategoriEkstrakurikuler extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'kategori_ekstrakurikuler';

    /**
     * Tabel kategori_ekstrakurikuler hanya memiliki kolom updated_at.
     */
    public const CREATED_AT = null;

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'slug',
        'icon_name',
        'description',
        'sort_order',
        'is_active',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'sort_order' => 'integer',
        'is_active' => 'boolean',
        'updated_at' => 'datetime',
    ];

    /**
     * Daftar ekstrakurikuler yang masuk dalam kategori ini.
     */
    public function ekstrakurikulers(): HasMany
    {
        return $this->hasMany(Ekstrakurikuler::class, 'category_id');
    }
}
