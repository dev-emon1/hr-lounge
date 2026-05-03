<?php

use App\Models\admin\CompanyDefinition;
use App\Models\Category;
use App\Models\Childcat;
use App\Models\Subcategory;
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

        Schema::dropIfExists('company_hierarchies');
        Schema::create('company_hierarchies', function (Blueprint $table) {
            $table->id();
            $table->string('hierarchy_name')->nullable();
            $table->bigInteger('company_definition_id')->nullable()->comment('company definition id');
            $table->bigInteger('upper_label')->nullable()->comment('set company track');
            $table->bigInteger('parent_label')->nullable()->comment('immediate upper label set');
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
            $table->bigInteger('country_id')->nullable();
            $table->bigInteger('location_id')->nullable();
            $table->bigInteger('city_id')->nullable();
            $table->string('logo')->nullable();
            $table->string('header_img')->nullable();
            $table->string('footer_img')->nullable();
            $table->string('geofence')->nullable();
            $table->string('classification')->nullable();
            $table->string('top_level')->nullable();
            $table->bigInteger('cost_code')->nullable();
            $table->string('cost_name')->nullable();
            $table->string('cost_description')->nullable();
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
        Schema::dropIfExists('company_hierarchies');
    }
};
