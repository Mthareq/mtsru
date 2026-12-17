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
        Schema::create('berita', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('author_id')->nullable()->index('fk_berita_penulis');
            $table->string('title');
            $table->string('slug')->unique('uk_berita_slug');
            $table->text('excerpt');
            $table->longText('content');
            $table->string('cover_image', 500);
            $table->enum('status', ['published', 'draft', 'scheduled'])->default('draft');
            $table->dateTime('published_at')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();

            $table->index(['status', 'published_at'], 'idx_berita_status_pub');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('berita');
    }
};
