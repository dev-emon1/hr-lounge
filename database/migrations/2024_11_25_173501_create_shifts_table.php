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
        Schema::create('shifts', function (Blueprint $table) {
            $table->id();
            $table->string('shift_name')->nullable();
            $table->string('shift_color')->nullable();
            $table->string('abbreviation')->nullable();
            $table->smallInteger('shift_group_id');
            // $table->smallInteger('company_id');
            $table->json('hierarchy_id');
            $table->string('duration')->nullable();
            $table->time('start_time')->nullable();
            $table->time('end_time')->nullable();
            $table->time('start_margin');
            $table->time('end_margin');
            // $table->date('start_date');
            // $table->date('end_date')->nullable();
            // $table->string('off_day')->nullable();
            $table->json('behaviour');
            $table->json('overtime');
            $table->json('absence');
            $table->json('breaks');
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
        Schema::dropIfExists('shifts');
    }
};
