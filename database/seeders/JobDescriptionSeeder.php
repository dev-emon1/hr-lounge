<?php

namespace Database\Seeders;

use App\Models\admin\JobDescription;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class JobDescriptionSeeder extends Seeder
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
                'reviewd_date' => Null,
                'upgrate_designation' => 'Senior Developer',
                'purpose_of_designation' => 'To develop and maintain software applications',
                'staff' => '5',
                'file' => 'job_description_Null.pdf',
                'financed_responsibility' => 'Budgeting and financial oversight for the project',
                'others_info' => 'Must have 5+ years of experience in software development',
            ],
            [
                'salary_grade_id' => Null,
                'corporate_title_id' => Null,
                'designation_id' => Null,
                'reviewd_date' => Null,
                'upgrate_designation' => 'Team Lead',
                'purpose_of_designation' => 'To lead the team and ensure project delivery',
                'staff' => 'Null0',
                'file' => 'job_description_Null.pdf',
                'financed_responsibility' => 'Handling team budgets and financial reporting',
                'others_info' => 'Leadership and team management skills required',
            ],
            [
                'salary_grade_id' => Null,
                'corporate_title_id' => Null,
                'designation_id' => Null,
                'reviewd_date' => Null,
                'upgrate_designation' => 'Project Manager',
                'purpose_of_designation' => 'To oversee and manage projects from initiation to delivery',
                'staff' => 'Null0',
                'file' => 'job_description_Null.pdf',
                'financed_responsibility' => 'Overall project budget and financial planning',
                'others_info' => 'PMP certification is preferred',
            ],
        ];

        foreach ($items as $item) {
            JobDescription::create($item);
        }
    }
}
