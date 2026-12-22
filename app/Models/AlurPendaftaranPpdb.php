<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AlurPendaftaranPpdb extends Model
{
    protected $table = 'alur_pendaftaran_ppdb';

    public const CREATED_AT = null;

    protected $fillable = [
        'track_id',
        'step_description',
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
