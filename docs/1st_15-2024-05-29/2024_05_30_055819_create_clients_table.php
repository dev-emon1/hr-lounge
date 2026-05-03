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

        Schema::create('clients', function (Blueprint $table) {
            $table->id();
            $table->string('client_code')->unique();
            $table->string('client_name');
            $table->string('client_email')->unique();
            $table->bigInteger('client_mobile')->nullable();
            $table->string('business_name')->nullable();
            $table->string('client_address')->nullable();
            $table->bigInteger('package_id');
            $table->foreign('package_id')->references('id')->on('packages');
            $table->date('registration_date');
            $table->date('expire_date')->nullable();
            $table->string('header_image')->nullable();
            $table->string('client_entry_by')->nullable();
            $table->date('client_entry_date')->nullable();
            $table->string('client_updated_by')->nullable();
            $table->smallInteger('status');
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('clients');
    }
};
