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

        Schema::create('bulkattachements', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('cat_id');
            $table->bigInteger('sub_cat_id');
            $table->string('child_cat_id')->nullable();
            $table->smallInteger('sub_child_cat_id');
            $table->string('name');
            $table->bigInteger('attachment_type');
            $table->json('file');
            $table->bigInteger('visible_to');
            $table->date('document_date');
            $table->date('sumited_date');
            $table->smallInteger('status');
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bulkattachements');
    }
};
