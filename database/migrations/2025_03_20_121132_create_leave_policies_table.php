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
        // Schema::create('leave_policies', function (Blueprint $table) {
        //     $table->id();
        //     $table->string('name')->unique();
        //     $table->text('description')->nullable();
        //     $table->boolean('is_active')->default(true);
        //     $table->unsignedBigInteger('created_by')->nullable();
        //     $table->unsignedBigInteger('updated_by')->nullable();
        //     $table->unsignedBigInteger('deleted_by')->nullable();
        //     // $table->foreign('created_by')->references('id')->on('users')->onDelete('cascade');
        //     // $table->foreign('updated_by')->references('id')->on('users')->onDelete('cascade');
        //     // $table->foreign('deleted_by')->references('id')->on('users')->onDelete('cascade');
        //     $table->timestamps();
        // });

        Schema::create('leave_policies', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->text('description')->nullable();
            $table->boolean('is_active')->default(true);
        
            // Audit Fields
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
        // Schema::dropIfExists('leave_policies');
        // Schema::dropIfExists('leave_types'); // Drop child first
        Schema::dropIfExists('leave_policies'); // Then parent
    }
};
