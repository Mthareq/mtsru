<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PrestasiSiswa extends Model
{
    /**
     * Nilai bidang yang diizinkan kolom enum.
     *
     * @var array<int, string>
     */
    public const BIDANG = ['Akademik', 'Olahraga', 'Seni & Budaya', 'Teknologi', 'Keagamaan'];

    /**
     * Nilai tingkat yang diizinkan kolom enum.
     *
     * @var array<int, string>
     */
    public const TINGKAT = ['Internasional', 'Nasional', 'Provinsi', 'Kota'];

    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'prestasi_siswa';

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'student_name',
        'student_class',
        'competition_name',
        'organizer',
        'field_category',
        'level',
        'award_title',
        'achievement_date',
        'photo_url',
        'is_featured',
        'is_visible',
        'featured_order',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'achievement_date' => 'date',
        'is_featured' => 'boolean',
        'is_visible' => 'boolean',
        'featured_order' => 'integer',
    ];

    /**
     * Daftar bidang yang benar-benar ada di data prestasi.
     *
     * @return array<int, string>
     */
    public static function bidangOptions(): array
    {
        return static::query()
            ->whereNotNull('field_category')
            ->distinct()
            ->orderBy('field_category')
            ->pluck('field_category')
            ->all();
    }

    /**
     * Daftar tingkat yang benar-benar ada di data prestasi.
     *
     * @return array<int, string>
     */
    public static function tingkatOptions(): array
    {
        return static::query()
            ->whereNotNull('level')
            ->distinct()
            ->orderBy('level')
            ->pluck('level')
            ->all();
    }
}
