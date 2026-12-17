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
        Schema::create('jalur_ppdb', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('academic_year', 30)->comment('Contoh: TP 2027/2028');
            $table->enum('track_code', ['tes', 'prestasi']);
            $table->string('tab_title', 120);
            $table->string('sub_label', 120);
            $table->text('summary');
            $table->string('cover_image', 500)->nullable();
            $table->string('pdf_file_url', 500)->nullable();
            $table->string('flipbook_url', 500)->nullable();
            $table->string('portal_url', 500)->default('https://ppdb.mtsru.sch.id');
            $table->boolean('is_open')->default(true);
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();

            $table->unique(['academic_year', 'track_code'], 'uk_jalur_ppdb_tahun_kode');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('jalur_ppdb');
    }
};
