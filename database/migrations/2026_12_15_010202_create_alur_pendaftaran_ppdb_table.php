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
        Schema::create('alur_pendaftaran_ppdb', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('track_id');
            $table->text('step_description');
            $table->integer('sort_order')->default(0);
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();

            $table->index(['track_id', 'sort_order'], 'idx_alur_ppdb_jalur');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('alur_pendaftaran_ppdb');
    }
};
