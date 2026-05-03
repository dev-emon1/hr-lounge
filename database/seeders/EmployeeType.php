<?php

namespace Database\Seeders;

use App\Models\admin\Emtype;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class EmployeeType extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            'Full-Time',
            'Part-Time',
            'Independent Contractors',
            'Temporary',
            'Subcontractors',
            'Tenured',
            'At-Will',
            'Leased',
            'Job-Share',
            'Apprenticed',
            'Journeyman/Master',
            'Interns',
        ];

        foreach ($items as $item) {
            Emtype::create([
                'name' => $item,
            ]);
        }
    }
}
