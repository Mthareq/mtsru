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
        Schema::create('daftar_ketentuan_ppdb', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('track_id');
            $table->enum('section_type', ['syarat', 'ketentuan_tes', 'daftar_ulang']);
            $table->text('item_text');
            $table->integer('sort_order')->default(0);
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();

            $table->index(['track_id', 'section_type', 'sort_order'], 'idx_ketentuan_ppdb_jalur');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('daftar_ketentuan_ppdb');
    }
};
