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
        Schema::create('tautan_navigasi', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->enum('placement', ['navbar_cta', 'navbar_portal', 'footer_external']);
            $table->string('label', 120);
            $table->string('url', 500);
            $table->boolean('open_in_new_tab')->default(true);
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();

            $table->index(['placement', 'is_active', 'sort_order'], 'idx_tautan_navigasi_placement');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tautan_navigasi');
    }
};
