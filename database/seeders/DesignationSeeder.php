<?php

namespace Database\Seeders;

use App\Models\admin\Designation;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DesignationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            [
                'salary_grade_id' => Null,
                'corporate_title_id' => Null,
                'designation_id' => Null,
                'name' => 'Junior Developer',
            ],
            [
                'salary_grade_id' => Null,
                'corporate_title_id' => Null,
                'designation_id' => Null,
                'name' => 'Senior Developer',
            ],
            [
                'salary_grade_id' => Null,
                'corporate_title_id' => Null,
                'designation_id' => Null,
                'name' => 'Team Lead',
            ],
            [
                'salary_grade_id' => Null,
                'corporate_title_id' => Null,
                'designation_id' => Null,
                'name' => 'Project Manager',
            ],
        ];

        foreach ($items as $item) {
            Designation::create($item);
        }
    }
}
