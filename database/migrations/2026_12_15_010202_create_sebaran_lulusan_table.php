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
        Schema::create('sebaran_lulusan', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('batch_id');
            $table->string('school_name', 180)->comment('Nama MA / SMA / SMK tujuan lulusan MTs RU');
            $table->enum('category', ['Negeri', 'Swasta', 'Luar Negeri', 'Lainnya'])->default('Negeri');
            $table->unsignedInteger('student_count')->default(0);
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrentOnUpdate()->useCurrent();

            $table->index(['batch_id', 'student_count'], 'idx_sebaran_lulusan_batch');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sebaran_lulusan');
    }
};
