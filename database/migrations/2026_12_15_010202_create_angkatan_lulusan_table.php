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
        Schema::create('angkatan_lulusan', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('academic_year', 30)->unique('uk_angkatan_lulusan_tahun')->comment('Contoh: 2024–2025');
            $table->unsignedInteger('total_graduates')->default(0);
            $table->unsignedInteger('negeri_count')->default(0);
            $table->unsignedInteger('swasta_count')->default(0);
            $table->unsignedInteger('abroad_count')->default(0);
            $table->unsignedInteger('other_count')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('angkatan_lulusan');
    }
};
