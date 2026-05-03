<?php

namespace Database\Seeders;

use App\Models\admin\Emcategory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class EmployeeCategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            [
                'emtype_id' => Null,
                'name' => 'Worker',
            ],
            [
                'emtype_id' => Null,
                'name' => 'Employed',
            ],
            [
                'emtype_id' => Null,
                'name' => 'Contractor',
            ],
            [
                'emtype_id' => Null,
                'name' => 'Self Employed',
            ],
        ];

        foreach ($items as $item) {
            Emcategory::create($item);
        }
    }
}
