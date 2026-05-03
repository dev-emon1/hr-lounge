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
        // Schema::create('leave_types', function (Blueprint $table) {
        //     $table->id();
        //     $table->unsignedBigInteger('leave_policy_id');
        //     //Leave Type info
        //     $table->string('name');
        //     $table->text('description')->nullable();
        //     $table->string('leave_credit');
        //     $table->string('calendar_type');
        //     $table->integer('duration')->nullable();
        //     $table->string('duration_unit')->nullable();
        //     $table->integer('calculation_after')->nullable();
        //     $table->string('calculation_basis');
        //     $table->string('leave_for');
        //     // Allocation
        //     $table->boolean('based_on_doj')->default(false);
        //     $table->string('leave_status');
        //     $table->integer('leave_days')->nullable();
        //     $table->integer('for_every_days')->nullable();
        //     $table->boolean('depends_on_service_length')->default(false);
        //     // Avail
        //     $table->boolean('consecutive_limit_on_service_length')->default(false);
        //     $table->boolean('consecutive_limit')->default(false);
        //     $table->integer('limit_leave_days')->nullable();
        //     $table->boolean('days_gap_between')->default(false);
        //     $table->integer('days_gap_limit')->nullable();
        //     $table->boolean('allow_without_approval')->default(false);
        //     $table->boolean('allow_advance_leave')->default(false);
        //     $table->boolean('include_weekend')->default(false);
        //     $table->boolean('include_holiday')->default(false);
        //     $table->boolean('allow_preceding_weekend')->default(false);
        //     $table->boolean('allow_preceding_holiday')->default(false);
        //     $table->boolean('allow_succeeding_weekend')->default(false);
        //     $table->boolean('allow_succeeding_holiday')->default(false);
        //     $table->integer('hours_aodl')->nullable();
        //     // Carry Forward
        //     $table->boolean('carry_forward_service_length')->default(false);
        //     $table->boolean('carry_forward')->default(false);
        //     $table->integer('carry_forward_limit')->nullable();
        //     $table->integer('max_carry_forward_limit')->nullable();
        //     $table->timestamps();

        //     $table->foreign('leave_policy_id')->references('id')->on('leave_policies')->onDelete('cascade');
        //     $table->index(['leave_policy_id', 'name']);
        // });
        
        Schema::create('leave_types', function (Blueprint $table) {
            $table->id();
            $table->foreignId('leave_policy_id')->constrained()->onDelete('cascade');
        
            // Leave Type Info
            $table->string('name');
            $table->text('description')->nullable();
            $table->string('leave_credit');
            $table->string('calendar_type'); // consider enum: 'calendar_year', 'fiscal_year', etc.
            $table->integer('duration')->nullable();
            $table->string('duration_unit')->nullable(); // e.g., 'days', 'months', 'years'
            $table->integer('calculation_after')->nullable(); // e.g., 10.5 days
            $table->string('calculation_basis'); // e.g., 'DOJ', 'DOC'
            $table->string('leave_for'); // e.g., 'male', 'female', 'all'
        
            // Allocation
            $table->boolean('based_on_doj')->default(false);
            $table->string('leave_status'); // e.g., 'Fixed', 'Base_on_working_day', 'pending'
            $table->json('day_type_id')->nullable(); // JSON to store multiple day type IDs
            $table->integer('leave_days')->nullable();
            $table->integer('for_every_days')->nullable();
            $table->boolean('depends_on_service_length')->default(false);
        
            // Avail
            $table->boolean('consecutive_limit_on_service_length')->default(false);
            $table->boolean('consecutive_limit')->default(false);
            $table->integer('limit_leave_days')->nullable();
            $table->boolean('days_gap_between')->default(false);
            $table->integer('days_gap_limit')->nullable();
            $table->boolean('allow_without_approval')->default(false);
            $table->boolean('allow_advance_leave')->default(false);
            $table->boolean('include_weekend')->default(false);
            $table->boolean('include_holiday')->default(false);
            $table->boolean('allow_preceding_weekend')->default(false);
            $table->boolean('allow_preceding_holiday')->default(false);
            $table->boolean('allow_succeeding_weekend')->default(false);
            $table->boolean('allow_succeeding_holiday')->default(false);
            $table->integer('hours_aodl')->nullable();
        
            // Carry Forward
            $table->boolean('carry_forward_service_length')->default(false);
            $table->boolean('carry_forward')->default(false);
            $table->integer('carry_forward_limit')->nullable();
            $table->integer('max_carry_forward_limit')->nullable();
            
            $table->smallInteger('status')->default(1);
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->unsignedBigInteger('deleted_by')->nullable();
            $table->softDeletes();
            $table->timestamps();
        
            $table->index('leave_policy_id');
            $table->index('name');
        });
        
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('leave_types');
    }
};
