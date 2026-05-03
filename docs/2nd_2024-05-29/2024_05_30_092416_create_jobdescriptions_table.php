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
        Schema::disableForeignKeyConstraints();

        Schema::create('jobdescriptions', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('cat_id');
            $table->foreign('cat_id')->references('id')->on('categories');
            $table->bigInteger('sub_cat_id');
            $table->foreign('sub_cat_id')->references('id')->on('sub_categories');
            $table->string('child_cat_id');
            $table->foreign('child_cat_id')->references('id')->on('child_categories');
            $table->smallInteger('sub_child_cat_id')->nullable();
            $table->foreign('sub_child_cat_id')->references('id')->on('subchildcats');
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
            $table->smallInteger('status');
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('jobdescriptions');
    }
};
