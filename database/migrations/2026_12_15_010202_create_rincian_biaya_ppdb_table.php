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
        Schema::create('rincian_biaya_ppdb', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('track_id');
            $table->string('fee_component', 180);
            $table->string('amount_text', 120);
            $table->integer('sort_order')->default(0);
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();

            $table->index(['track_id', 'sort_order'], 'idx_rincian_biaya_ppdb_jalur');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rincian_biaya_ppdb');
    }
};
