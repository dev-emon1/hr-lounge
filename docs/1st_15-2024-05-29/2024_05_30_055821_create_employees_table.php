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

        Schema::create('employees', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('cat_id')->nullable();
            $table->bigInteger('sub_cat_id')->nullable();
            $table->foreign('sub_cat_id')->references('id')->on('sub_categories');
            $table->bigInteger('child_cat_id')->nullable();
            $table->foreign('child_cat_id')->references('id')->on('child_categories');
            $table->bigInteger('sub_child_cat_id')->nullable();
            $table->foreign('sub_child_cat_id')->references('id')->on('subchildcats');
            $table->string('employee_id');
            $table->bigInteger('company_id');
            $table->foreign('company_id')->references('id')->on('companies');
            $table->bigInteger('Salutation_id');
            $table->string('first_name')->nullable();
            $table->string('last_name')->nullable();
            $table->bigInteger('religion_id')->nullable();
            $table->bigInteger('gender_id')->nullable();
            $table->bigInteger('age')->nullable();
            $table->date('date_of_birth')->nullable();
            $table->bigInteger('nid_number')->nullable();
            $table->string('nationality')->nullable();
            $table->string('blood_group')->nullable();
            $table->string('tin_no')->nullable();
            $table->bigInteger('birth_reg_no')->nullable();
            $table->string('marital_status')->nullable();
            $table->string('signature')->nullable();
            $table->string('nick_name')->nullable();
            $table->string('father_name')->nullable();
            $table->string('mother_name')->nullable();
            $table->string('spouse_name')->nullable();
            $table->text('local_present_address')->nullable();
            $table->text('local_permanent_address')->nullable();
            $table->text('employee_informations')->nullable();
            $table->text('employee_details')->nullable();
            $table->text('confirmation_details')->nullable();
            $table->text('resignation_details')->nullable();
            $table->text('workstation_details')->nullable();
            $table->text('present_contacts')->nullable();
            $table->text('permanent_contacts')->nullable();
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
            $table->smallInteger('status')->nullable();
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employees');
    }
};
