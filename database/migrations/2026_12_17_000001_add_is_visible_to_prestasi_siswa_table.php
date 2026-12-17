<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('prestasi_siswa', function (Blueprint $table) {
            $table->boolean('is_visible')
                ->default(true)
                ->after('is_featured')
                ->comment('1 = tampil di dinding prestasi publik');
            $table->index(['is_visible', 'id'], 'idx_prestasi_visible');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('prestasi_siswa', function (Blueprint $table) {
            $table->dropIndex('idx_prestasi_visible');
            $table->dropColumn('is_visible');
        });
    }
};
