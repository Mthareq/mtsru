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
        Schema::create('jadwal_ppdb', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('track_id');
            $table->string('date_label', 120);
            $table->string('event_title', 180);
            $table->string('venue_detail')->nullable();
            $table->integer('sort_order')->default(0);
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();

            $table->index(['track_id', 'sort_order'], 'idx_jadwal_ppdb_jalur');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('jadwal_ppdb');
    }
};
