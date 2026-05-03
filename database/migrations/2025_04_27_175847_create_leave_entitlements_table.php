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
        Schema::create('leave_entitlements', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('client_id');
            $table->foreignId('leave_year_id')->constrained()->onDelete('cascade');
            $table->foreignId('calendar_group_id')->constrained()->onDelete('cascade');
            $table->foreignId('leave_policy_id')->constrained()->onDelete('cascade');

            $table->boolean('eligibility_criteria')->default(true);
            $table->softDeletes();
            $table->timestamps();

            // Optional: index only existing columns for performance
            $table->index('leave_year_id');
            $table->index('calendar_group_id');
            $table->index('leave_policy_id');
        });

        Schema::create('leave_entitlement_employee', function (Blueprint $table) {
            $table->id();
            $table->foreignId('leave_entitlement_id')->constrained('leave_entitlements')->onDelete('cascade');
            // $table->json('entitled_days'); // leave type wise number of days entitled
            $table->foreignId('employee_id')->constrained()->onDelete('cascade'); // assumes employees table
            $table->integer('created_by')->nullable(); // user ID of the creator
            $table->integer('updated_by')->nullable(); // user ID of the updater
            $table->softDeletes();
            $table->timestamps();

            // Optional: index only existing columns for performance
            $table->index('leave_entitlement_id');
            $table->index('employee_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('leave_entitlement_employee');
        Schema::dropIfExists('leave_entitlements');
    }
};
