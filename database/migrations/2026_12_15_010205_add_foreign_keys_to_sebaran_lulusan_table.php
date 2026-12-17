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
        Schema::table('sebaran_lulusan', function (Blueprint $table) {
            $table->foreign(['batch_id'], 'fk_sebaran_lulusan_angkatan')->references(['id'])->on('angkatan_lulusan')->onUpdate('no action')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('sebaran_lulusan', function (Blueprint $table) {
            $table->dropForeign('fk_sebaran_lulusan_angkatan');
        });
    }
};
