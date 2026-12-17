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
        Schema::create('prestasi_siswa', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('student_name', 180);
            $table->string('student_class', 60);
            $table->string('competition_name');
            $table->string('organizer', 200);
            $table->enum('field_category', ['Akademik', 'Olahraga', 'Seni & Budaya', 'Teknologi', 'Keagamaan'])->default('Akademik');
            $table->enum('level', ['Internasional', 'Nasional', 'Provinsi', 'Kota'])->default('Nasional');
            $table->string('award_title', 120);
            $table->date('achievement_date');
            $table->string('photo_url', 500)->nullable();
            $table->boolean('is_featured')->default(false)->comment('1 = tampil di Hall of Fame Aktivitas & Prestasi MTs RU');
            $table->integer('featured_order')->default(0);
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();

            $table->index(['is_featured', 'featured_order'], 'idx_prestasi_sorotan');
            $table->index(['level', 'field_category', 'achievement_date'], 'idx_prestasi_tingkat_bidang');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('prestasi_siswa');
    }
};
