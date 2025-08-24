<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('clients', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('domain');
            $table->string('industry');
            $table->string('country')->default('España');
            $table->string('logo')->nullable();
            $table->string('contact_email');
            $table->string('contact_phone')->nullable();
            $table->text('address')->nullable();
            $table->foreignId('manager_id')->constrained('users');
            $table->json('brand_colors')->default('{"primary": "#2563EB", "secondary": "#0D9488"}');
            $table->string('currency')->default('EUR');
            $table->string('timezone')->default('Europe/Madrid');
            $table->json('thresholds')->default('{"sessions": {"good": 10000, "warning": 5000}, "visibility": {"good": 75, "warning": 50}, "conversions": {"good": 100, "warning": 50}}');
            $table->boolean('is_active')->default(true);
            $table->text('notes')->nullable();
            $table->timestamps();
            
            $table->index(['manager_id', 'is_active']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('clients');
    }
};