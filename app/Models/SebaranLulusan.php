<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SebaranLulusan extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'sebaran_lulusan';

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'batch_id',
        'school_name',
        'category',
        'student_count',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'batch_id' => 'integer',
        'student_count' => 'integer',
    ];

    /**
     * Relasi ke angkatan lulusan.
     */
    public function angkatan(): BelongsTo
    {
        return $this->belongsTo(AngkatanLulusan::class, 'batch_id');
    }
}
