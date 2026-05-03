<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        // \App\Models\User::factory(10)->create();
        $this->call([
            PermissionTableSeeder::class,
            CreateAdminUserSeeder::class,
            BloodGroup::class,
            GenderSeeder::class,
            EmployeeType::class,
            MaritalSeeder::class,
            SalutationSeeder::class,
            RelationSeeder::class,
            NationalitySeeder::class,
            ReligionSeeder::class,
            AttachmentSeeder::class,
            SliderSeeder::class,
            WorldSeeder::class,
            LocationSeeder::class,
            SublocationSeeder::class,
            CostCenterSeeder::class,
            EmployeeCategorySeeder::class,
            SalaryGradeSeeder::class,
            CorporateTitleSeeder::class,
            DesignationSeeder::class,
            JobDescriptionSeeder::class,
            DayTypeSeeder::class,
        ]);
    }
}


