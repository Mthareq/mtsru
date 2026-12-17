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
        Schema::table('alur_pendaftaran_ppdb', function (Blueprint $table) {
            $table->foreign(['track_id'], 'fk_alur_ppdb_jalur')->references(['id'])->on('jalur_ppdb')->onUpdate('no action')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('alur_pendaftaran_ppdb', function (Blueprint $table) {
            $table->dropForeign('fk_alur_ppdb_jalur');
        });
    }
};
