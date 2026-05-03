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

        Schema::create('sublocations', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('child_cat_id');
            $table->bigInteger('location_id');
            $table->string('head_of_sub_location')->nullable();
            $table->string('description')->nullable();
            $table->smallInteger('status');
            $table->softDeletes();
            $table->timestamps();
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sublocations');
    }
};
