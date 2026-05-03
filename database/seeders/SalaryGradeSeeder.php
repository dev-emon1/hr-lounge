<?php

namespace Database\Seeders;

use App\Models\admin\Salarygrade;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SalaryGradeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            [
                'name' => 'Grade A',
                'currency_id' => 1,
                'min' => 100000,
                'mid' => 150000,
                'max' => 200000,
            ],
            [
                'name' => 'Grade B',
                'currency_id' => 1,
                'min' => 80000,
                'mid' => 120000,
                'max' => 160000,
            ],
            [
                'name' => 'Grade C',
                'currency_id' => 1,
                'min' => 60000,
                'mid' => 90000,
                'max' => 120000,
            ],
            [
                'name' => 'Grade D',
                'currency_id' => 1,
                'min' => 25000,
                'mid' => 30000,
                'max' => 35000,
            ],
            [
                'name' => 'Grade E',
                'currency_id' => 1,
                'min' => 9000,
                'mid' => 12000,
                'max' => 18000,
            ],
        ];

        foreach ($items as $item) {
            Salarygrade::create($item);
        }
    }
}
