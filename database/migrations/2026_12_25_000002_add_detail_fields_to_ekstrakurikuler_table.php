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
        Schema::table('ekstrakurikuler', function (Blueprint $table) {
            $table->text('about_text')
                ->nullable()
                ->after('advisor_photo_url')
                ->comment('Isi Tentang Kegiatan pada halaman selengkapnya');
            $table->json('benefits')
                ->nullable()
                ->after('about_text')
                ->comment('Daftar Manfaat Bergabung pada halaman selengkapnya');
            $table->string('whatsapp_url', 500)
                ->nullable()
                ->after('benefits')
                ->comment('Link WhatsApp untuk tombol Hubungi Kami');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('ekstrakurikuler', function (Blueprint $table) {
            $table->dropColumn(['about_text', 'benefits', 'whatsapp_url']);
        });
    }
};
