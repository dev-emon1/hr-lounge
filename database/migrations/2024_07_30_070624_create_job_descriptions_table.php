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
        Schema::create('job_descriptions', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('salary_grade_id')->nullable();
            $table->bigInteger('corporate_title_id')->nullable();
            $table->bigInteger('designation_id')->nullable();
            $table->date('reviewd_date')->nullable();
            $table->string('upgrate_designation')->nullable();
            $table->text('purpose_of_designation')->nullable();
            $table->string('staff')->nullable();
            $table->string('file')->nullable();
            $table->text('financed_responsibility')->nullable();
            $table->text('others_info')->nullable();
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
        Schema::dropIfExists('job_descriptions');
    }
};
