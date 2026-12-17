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
        Schema::create('sejarah_linimasa', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('year', 20);
            $table->string('phase_title', 150);
            $table->text('description');
            $table->integer('sort_order')->default(0)->index('idx_sejarah_linimasa_order');
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sejarah_linimasa');
    }
};
