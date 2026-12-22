<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class JadwalPpdb extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'jadwal_ppdb';

    /**
     * Tabel jadwal_ppdb hanya memiliki kolom updated_at.
     */
    public const CREATED_AT = null;

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'track_id',
        'date_label',
        'event_title',
        'venue_detail',
        'sort_order',
    ];

    /**
     * Konversi tipe data atribut.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'track_id' => 'integer',
        'sort_order' => 'integer',
        'updated_at' => 'datetime',
    ];

    /**
     * Relasi ke jalur PPDB.
     */
    public function jalur(): BelongsTo
    {
        return $this->belongsTo(JalurPpdb::class, 'track_id');
    }
}
