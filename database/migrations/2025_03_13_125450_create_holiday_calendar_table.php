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
        Schema::create('holiday_calendars', function (Blueprint $table) {
            $table->id();
        
            $table->foreignId('leave_year_id')->constrained('leave_years')->onDelete('cascade');
            $table->foreignId('day_type_id')->constrained('holiday_types')->onDelete('cascade');
            $table->foreignId('calendar_group_id')->constrained('calendar_groups')->onDelete('cascade');
        
            $table->json('holidays');
            $table->boolean('is_active')->default(true);
            // $table->smallInteger('status')->default(1);
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->unsignedBigInteger('deleted_by')->nullable();
            $table->softDeletes();
            $table->timestamps();
        
            // Correct indexes
            $table->index('leave_year_id');
            $table->index('day_type_id');
            $table->index('calendar_group_id');
        });
        
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('holiday_calendars');
    }
};
