<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class StatistikMadrasah extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'statistik_madrasah';

    /**
     * Tabel statistik_madrasah hanya memiliki kolom updated_at.
     */
    public const CREATED_AT = null;

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'placement',
        'icon_name',
        'numeric_value',
        'suffix',
        'label',
        'is_auto_synced',
        'sync_source',
        'sort_order',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'numeric_value' => 'integer',
        'is_auto_synced' => 'boolean',
        'sort_order' => 'integer',
        'updated_at' => 'datetime',
    ];

    /**
     * Scope untuk 4 kartu statistik bagian Dalam Angka.
     */
    public function scopeSectionStats(Builder $query): Builder
    {
        return $query->where('placement', 'section_stats')->orderBy('sort_order')->orderBy('id');
    }

    /**
     * Scope untuk 3 angka cepat di bawah Hero Beranda.
     */
    public function scopeHeroQuick(Builder $query): Builder
    {
        return $query->where('placement', 'hero_quick')->orderBy('sort_order')->orderBy('id');
    }
}
