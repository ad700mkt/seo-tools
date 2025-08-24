<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ga4_data', function (Blueprint $table) {
            $table->id();
            $table->foreignId('report_id')->constrained()->cascadeOnDelete();
            $table->integer('sessions')->default(0);
            $table->integer('users')->default(0);
            $table->integer('pageviews')->default(0);
            $table->integer('avg_engagement_time')->default(0);
            $table->integer('conversions')->default(0);
            $table->decimal('conversion_rate', 5, 2)->default(0);
            $table->decimal('revenue', 12, 2)->nullable();
            $table->integer('leads')->default(0);
            $table->timestamps();
            
            $table->index('report_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ga4_data');
    }
};