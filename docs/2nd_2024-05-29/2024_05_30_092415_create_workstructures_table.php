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

        Schema::create('workstructures', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('cat_id');
            $table->foreign('cat_id')->references('id')->on('categories');
            $table->bigInteger('sub_cat_id');
            $table->foreign('sub_cat_id')->references('id')->on('sub_categories');
            $table->string('child_cat_id')->nullable();
            $table->foreign('child_cat_id')->references('id')->on('child_categories');
            $table->smallInteger('sub_child_cat_id')->nullable();
            $table->foreign('sub_child_cat_id')->references('id')->on('subchildcats');
            $table->string('corporate_title')->nullable();
            $table->bigInteger('salary_grade_id')->nullable();
            $table->boolean('is_hierarchy')->nullable();
            $table->string('upgrate_level')->nullable();
            $table->bigInteger('level')->nullable();
            $table->string('designation_name')->nullable();
            $table->boolean('is_senior_mgt')->nullable();
            $table->string('functional_role')->nullable();
            $table->string('jd_category_name')->nullable();
            $table->string('jd_type_name')->nullable();
            $table->bigInteger('department_id')->nullable();
            $table->foreign('department_id')->references('id')->on('departments');
            $table->smallInteger('status');
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('workstructures');
    }
};
