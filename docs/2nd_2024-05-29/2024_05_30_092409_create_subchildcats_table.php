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

        Schema::create('subchildcats', function (Blueprint $table) {
            $table->id();
            $table->string('sub_child_cat_name');
            $table->string('image')->nullable();
            $table->bigInteger('child_cat_id');
            $table->foreign('child_cat_id')->references('id')->on('child_categories');
            $table->smallInteger('status');
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('subchildcats');
    }
};
