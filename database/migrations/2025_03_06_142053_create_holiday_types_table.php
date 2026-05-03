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
        Schema::create('holiday_types', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // e.g., Sunday, Public Holiday
            $table->text('description')->nullable();
            $table->enum('type', ['Working Day', 'Full Day Holiday', 'Half Day Holiday', 'Special Holiday']);
            // $table->decimal('leave_amount', 5, 2)->default(0.00); // Number of leave days/hours
            $table->string('display_color')->nullable(); // Color for UI display
            $table->boolean('exclude_in_leave')->default(false);
            $table->boolean('repeat_when_export')->default(false);
            $table->smallInteger('status')->default(1);
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->unsignedBigInteger('deleted_by')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('day_types');
    }
};
