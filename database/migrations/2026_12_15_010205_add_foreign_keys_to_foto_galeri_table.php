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
        Schema::table('foto_galeri', function (Blueprint $table) {
            $table->foreign(['album_id'], 'fk_foto_galeri_album')->references(['id'])->on('album_galeri')->onUpdate('no action')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('foto_galeri', function (Blueprint $table) {
            $table->dropForeign('fk_foto_galeri_album');
        });
    }
};
