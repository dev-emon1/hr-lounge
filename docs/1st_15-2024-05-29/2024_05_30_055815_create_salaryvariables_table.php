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

        Schema::create('salaryvariables', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('cat_id');
            $table->foreign('cat_id')->references('id')->on('categories');
            $table->bigInteger('sub_cat_id');
            $table->foreign('sub_cat_id')->references('id')->on('sub_categories');
            $table->bigInteger('child_cat_id');
            $table->foreign('child_cat_id')->references('id')->on('child_categories');
            $table->bigInteger('sub_child_cat_id');
            $table->foreign('sub_child_cat_id')->references('id')->on('subchildcats');
            $table->string('grade_name');
            $table->bigInteger('min_salary');
            $table->bigInteger('mid_salary');
            $table->bigInteger('max_salary');
            $table->bigInteger('currency_id');
            $table->bigInteger('country_id');
            $table->json('slots');
            $table->smallInteger('status');
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('salaryvariables');
    }
};
