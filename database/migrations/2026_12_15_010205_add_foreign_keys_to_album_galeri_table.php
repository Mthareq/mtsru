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
        Schema::table('album_galeri', function (Blueprint $table) {
            $table->foreign(['news_id'], 'fk_album_galeri_berita')->references(['id'])->on('berita')->onUpdate('no action')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('album_galeri', function (Blueprint $table) {
            $table->dropForeign('fk_album_galeri_berita');
        });
    }
};
