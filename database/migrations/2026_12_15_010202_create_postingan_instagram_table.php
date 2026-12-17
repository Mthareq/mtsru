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
        Schema::create('postingan_instagram', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('thumbnail_url', 500);
            $table->string('caption');
            $table->string('post_url', 500);
            $table->integer('sort_order')->default(0)->index('idx_postingan_ig_order');
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('postingan_instagram');
    }
};
