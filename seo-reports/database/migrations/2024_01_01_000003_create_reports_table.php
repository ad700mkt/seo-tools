<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('client_id')->constrained()->cascadeOnDelete();
            $table->foreignId('manager_id')->constrained('users');
            $table->string('period'); // 2024-07
            $table->string('title');
            $table->enum('status', ['draft', 'processing', 'completed', 'published'])->default('draft');
            $table->string('excel_file_url')->nullable();
            $table->string('ga4_engagement_file_url')->nullable();
            $table->string('ga4_reports_file_url')->nullable();
            $table->json('processing_log')->default('[]');
            $table->text('manager_notes')->nullable();
            $table->text('client_notes')->nullable();
            $table->boolean('is_visible')->default(true);
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
            
            $table->unique(['client_id', 'period']);
            $table->index(['manager_id', 'status']);
            $table->index('period');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reports');
    }
};