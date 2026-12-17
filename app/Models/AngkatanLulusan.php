<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AngkatanLulusan extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'angkatan_lulusan';

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'academic_year',
        'total_graduates',
        'negeri_count',
        'swasta_count',
        'abroad_count',
        'other_count',
        'is_active',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'total_graduates' => 'integer',
        'negeri_count' => 'integer',
        'swasta_count' => 'integer',
        'abroad_count' => 'integer',
        'other_count' => 'integer',
        'is_active' => 'boolean',
    ];

    /**
     * Relasi ke daftar sekolah tujuan lulusan.
     */
    public function sebaranLulusans(): HasMany
    {
        return $this->hasMany(SebaranLulusan::class, 'batch_id')
            ->orderByDesc('student_count')
            ->orderBy('id');
    }
}
