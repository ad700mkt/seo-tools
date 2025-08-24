<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('keywords', function (Blueprint $table) {
            $table->id();
            $table->foreignId('report_id')->constrained()->cascadeOnDelete();
            $table->string('keyword');
            $table->string('url');
            $table->integer('current_position');
            $table->integer('previous_position')->nullable();
            $table->integer('search_volume')->default(0);
            $table->string('category')->nullable();
            $table->string('intent')->nullable();
            $table->string('country')->default('ES');
            $table->integer('position_change')->default(0);
            $table->integer('difficulty')->nullable();
            $table->decimal('cpc', 10, 2)->nullable();
            $table->integer('estimated_traffic')->default(0);
            $table->string('screenshot_url')->nullable();
            $table->timestamps();
            
            $table->index(['report_id', 'current_position']);
            $table->index('keyword');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('keywords');
    }
};