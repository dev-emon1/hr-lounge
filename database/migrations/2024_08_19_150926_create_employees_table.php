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
        Schema::create('employees', function (Blueprint $table) {
            $table->id();

            $table->integer('client_id');
            $table->integer('user_id');
            $table->string('employee_id')->nullable();

            $table->string('first_name')->nullable();
            $table->string('last_name')->nullable();
            $table->string('nick_name')->nullable();
            $table->string('father_name')->nullable();
            $table->string('mother_name')->nullable();
            $table->string('spouse_name')->nullable();

            $table->json('employee_informations')->nullable();
            $table->json('employee_details')->nullable();
            $table->json('confirmation_details')->nullable();

            $table->json('workstation_details')->nullable();

            $table->json('present_address')->nullable();
            $table->json('permanent_address')->nullable();
            $table->json('official_contacts')->nullable();
            $table->json('social_contacts')->nullable();

            $table->json('other_details')->nullable();

            $table->json('work_experiences')->nullable();
            $table->json('dependent_details')->nullable();
            $table->json('emergency_details')->nullable();
            $table->json('nominee_details')->nullable();
            $table->json('edutactional_details')->nullable();
            $table->json('traning_details')->nullable();
            $table->json('certification_details')->nullable();
            $table->json('bank_details')->nullable();
            $table->json('passport_others')->nullable();
            $table->json('attachments')->nullable();
            $table->json('office_items')->nullable();
            $table->json('direct_reporting')->nullable();
            $table->json('indirect_reporting')->nullable();
            $table->json('supervisor_reporting')->nullable();


            $table->string('image')->nullable();
            $table->string('signature')->nullable();
            $table->string('cover')->nullable();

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
        Schema::dropIfExists('employees');
    }
};
