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
        Schema::create('statistik_madrasah', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->enum('placement', ['hero_quick', 'section_stats'])->default('section_stats');
            $table->string('icon_name', 60)->nullable();
            $table->unsignedInteger('numeric_value')->default(0);
            $table->string('suffix', 10)->default('+');
            $table->string('label', 100);
            $table->boolean('is_auto_synced')->default(false)->comment('1 = hitung otomatis dari modul terkait');
            $table->enum('sync_source', ['manual', 'prestasi_siswa', 'ekstrakurikuler'])->default('manual');
            $table->integer('sort_order')->default(0);
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();

            $table->index(['placement', 'sort_order'], 'idx_statistik_madrasah_placement');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('statistik_madrasah');
    }
};
