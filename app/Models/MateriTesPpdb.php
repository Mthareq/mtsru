<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MateriTesPpdb extends Model
{
    protected $table = 'materi_tes_ppdb';

    public const CREATED_AT = null;

    protected $fillable = [
        'track_id',
        'subject_name',
        'coverage_description',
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
