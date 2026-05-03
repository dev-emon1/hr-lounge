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

        Schema::create('child_categories', function (Blueprint $table) {
            $table->id();
            $table->string('child_cat_name');
            $table->string('image')->nullable();
            $table->bigInteger('sub_cat_id');
            $table->foreign('sub_cat_id')->references('id')->on('sub_categories');
            $table->smallInteger('status');
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('child_categories');
    }
};
