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
        Schema::create('bagian_halaman', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->enum('page_slug', ['beranda', 'tentang', 'aktivitas', 'ppdb']);
            $table->string('section_code', 10);
            $table->string('eyebrow', 120)->nullable();
            $table->string('title');
            $table->json('highlighted_words')->nullable()->comment('Array kata/frasa yang disorot warna emas #F4991A');
            $table->text('subtitle')->nullable();
            $table->string('banner_image', 500)->nullable();
            $table->string('cta_label', 100)->nullable();
            $table->string('cta_url', 500)->nullable();
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();

            $table->unique(['page_slug', 'section_code'], 'uk_bagian_halaman');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bagian_halaman');
    }
};
