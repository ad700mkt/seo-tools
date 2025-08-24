<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ga4_channels', function (Blueprint $table) {
            $table->id();
            $table->foreignId('ga4_data_id')->constrained()->cascadeOnDelete();
            $table->string('channel');
            $table->integer('sessions')->default(0);
            $table->integer('users')->default(0);
            $table->integer('conversions')->default(0);
            $table->decimal('percentage', 5, 2)->default(0);
            $table->timestamps();
            
            $table->index('ga4_data_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ga4_channels');
    }
};