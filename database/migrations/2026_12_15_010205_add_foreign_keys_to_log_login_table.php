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
        Schema::table('log_login', function (Blueprint $table) {
            $table->foreign(['user_id'], 'fk_log_login_pengguna')->references(['id'])->on('pengguna')->onUpdate('no action')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('log_login', function (Blueprint $table) {
            $table->dropForeign('fk_log_login_pengguna');
        });
    }
};
