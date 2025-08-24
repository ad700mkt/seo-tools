<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('work_plan_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('report_id')->constrained()->cascadeOnDelete();
            $table->text('task');
            $table->enum('type', ['technical', 'content', 'links', 'analysis']);
            $table->enum('status', ['pending', 'in-progress', 'completed', 'blocked'])->default('pending');
            $table->string('responsible');
            $table->enum('impact', ['high', 'medium', 'low']);
            $table->enum('effort', ['high', 'medium', 'low']);
            $table->date('start_date');
            $table->date('due_date');
            $table->text('notes')->nullable();
            $table->json('related_keywords')->nullable();
            $table->json('related_urls')->nullable();
            $table->timestamps();
            
            $table->index(['report_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('work_plan_items');
    }
};