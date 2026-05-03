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

        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('client_id')->unique();
            $table->foreign('client_id')->references('id')->on('clients');
            $table->bigInteger('child_client_id')->unique();
            $table->foreign('child_client_id')->references('id')->on('employees');
            $table->string('user_name');
            $table->string('user_type');
            $table->string('user_email')->unique();
            $table->string('user_password');
            $table->bigInteger('user_mobile')->nullable();
            $table->string('user_entry_by');
            $table->date('user_entry_date');
            $table->string('user_updated_by');
            $table->smallInteger('user_status');
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
