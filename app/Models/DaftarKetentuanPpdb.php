<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DaftarKetentuanPpdb extends Model
{
    protected $table = 'daftar_ketentuan_ppdb';

    public const CREATED_AT = null;

    protected $fillable = [
        'track_id',
        'section_type',
        'item_text',
        'sort_order',
    ];

    protected $casts = [
        'track_id' => 'integer',
        'sort_order' => 'integer',
        'updated_at' => 'datetime',
    ];

    public function jalur(): BelongsTo
    {
        return $this->belongsTo(JalurPpdb::class, 'track_id');
    }
}
