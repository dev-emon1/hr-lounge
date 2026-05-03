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
        Schema::create('labels', function (Blueprint $table) {
            $table->id();
            $table->json('column_name')->nullable();

            $table->string('add')->nullable();
            $table->string('edit')->nullable();
            $table->string('delete')->nullable();
            $table->string('submit')->nullable();
            $table->string('others')->nullable();

            $table->json('status')->nullable();
            $table->json('mandatory')->nullable();
            $table->json('mobile')->nullable();
            // $table->smallInteger('status')->default(1);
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
        Schema::dropIfExists('labels');
    }
};


