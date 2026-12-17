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
        Schema::create('tim_kepemimpinan', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('role_title', 150);
            $table->string('full_name', 180);
            $table->text('bio');
            $table->string('email', 150)->nullable();
            $table->string('photo_url', 500);
            $table->boolean('is_principal')->default(false)->comment('1 = sinkron otomatis ke kartu Kepala Madrasah di Beranda');
            $table->integer('sort_order')->default(0)->index('idx_tim_kepemimpinan_order');
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tim_kepemimpinan');
    }
};
