<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PengaturanSitus extends Model
{
    /**
     * Nama tabel di database.
     *
     * @var string
     */
    protected $table = 'pengaturan_situs';

    /**
     * Tabel pengaturan_situs hanya memiliki kolom updated_at.
     */
    public const CREATED_AT = null;

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'setting_key',
        'setting_value',
        'group_name',
    ];

    /**
     * Ambil nilai pengaturan berdasarkan key.
     */
    public static function getValue(string $key, mixed $default = null): mixed
    {
        $record = static::where('setting_key', $key)->first();

        return $record ? $record->setting_value : $default;
    }

    /**
     * Simpan atau perbarui nilai pengaturan berdasarkan key.
     */
    public static function setValue(string $key, mixed $value, string $group = 'general'): self
    {
        return static::updateOrCreate(
            ['setting_key' => $key],
            [
                'setting_value' => is_array($value) ? json_encode($value) : (string) $value,
                'group_name' => $group,
            ]
        );
    }
}
