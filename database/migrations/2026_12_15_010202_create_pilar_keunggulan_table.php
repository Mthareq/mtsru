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
        Schema::create('pilar_keunggulan', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('icon_name', 60);
            $table->string('title', 120);
            $table->string('description');
            $table->integer('sort_order')->default(0)->index('idx_pilar_keunggulan_order');
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pilar_keunggulan');
    }
};
