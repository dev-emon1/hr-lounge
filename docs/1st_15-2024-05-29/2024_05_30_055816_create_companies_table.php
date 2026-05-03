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

        Schema::create('companies', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('cat_id');
            $table->foreign('cat_id')->references('id')->on('categories');
            $table->bigInteger('sub_cat_id');
            $table->foreign('sub_cat_id')->references('id')->on('sub_categories');
            $table->bigInteger('child_cat_id');
            $table->foreign('child_cat_id')->references('id')->on('child_categories');
            $table->string('company_defination_code')->nullable();
            $table->foreign('company_defination_code')->references('id')->on('company_defination');
            $table->string('hierarchy_level')->nullable();
            $table->string('hierarchy_name')->nullable();
            $table->string('abbreviation')->nullable();
            $table->string('telephone')->nullable();
            $table->string('fax')->nullable();
            $table->string('email')->nullable();
            $table->string('url')->nullable();
            $table->string('address')->nullable();
            $table->string('head')->nullable();
            $table->string('title_of_head')->nullable();
            $table->string('administrator')->nullable();
            $table->string('additional_roles')->nullable();
            $table->bigInteger('country_id');
            $table->bigInteger('location_id');
            $table->string('logo')->nullable();
            $table->string('header_img')->nullable();
            $table->string('footer_img')->nullable();
            $table->string('geofence')->nullable();
            $table->string('classification')->nullable();
            $table->string('top_level')->nullable();
            $table->bigInteger('cost_code')->nullable();
            $table->string('cost_name')->nullable();
            $table->string('cost_description')->nullable();
            $table->smallInteger('status');
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('companies');
    }
};
