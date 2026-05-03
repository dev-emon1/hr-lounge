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
            $table->bigInteger('cat_id')->nullable();
            $table->bigInteger('sub_cat_id')->nullable();
            $table->string('employee_id')->nullable();
            $table->bigInteger('company_id')->nullable();

            $table->string('first_name')->nullable();
            $table->string('last_name')->nullable();
            $table->bigInteger('salutation_id')->nullable();
            $table->bigInteger('gender_id')->nullable();
            $table->string('blood_id')->nullable();
            $table->bigInteger('religion_id')->nullable();
            $table->string('nationality_id')->nullable();
            $table->string('marital_status')->nullable();
            $table->date('date_of_birth')->nullable();
            $table->bigInteger('age')->nullable();
            $table->string('father_name')->nullable();
            $table->string('mother_name')->nullable();
            $table->string('nick_name')->nullable();
            $table->string('spouse_name')->nullable();

            $table->json('present_address')->nullable();
            $table->json('permanent_address')->nullable();

            $table->string('nid_number')->nullable();
            $table->string('tin_no')->nullable();
            $table->string('birth_reg_no')->nullable();
            $table->string('passport')->nullable();
            $table->string('image')->nullable();
            $table->string('signature')->nullable();


            $table->json('personal_contact')->nullable();
            $table->json('emergency_contact')->nullable();

            $table->text('employee_informations')->nullable();
            $table->text('employee_details')->nullable();
            $table->text('confirmation_details')->nullable();
            $table->text('resignation_details')->nullable();
            $table->text('workstation_details')->nullable();
            $table->text('official_contacts')->nullable();
            $table->text('additional_social_datas')->nullable();
            $table->text('other_details')->nullable();
            $table->json('work_experiences')->nullable();
            $table->json('dependent_details')->nullable();
            $table->json('emergency_details')->nullable();
            $table->json('nominee_details')->nullable();
            $table->json('edutactional_details')->nullable();
            $table->json('bank_details')->nullable();
            $table->json('passport_or_others')->nullable();
            $table->json('attachments')->nullable();
            $table->json('office_item_issue')->nullable();
            $table->json('reporting')->nullable();
            $table->smallInteger('status')->default(1);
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
