<?php

namespace Database\Seeders;

use App\Models\admin\Cost;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CostCenterSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            [
                'cost_name' => 'xyz',
                'cost_description' => 'Dhanmondhi',
            ],
            [
                'cost_name' => 'abc',
                'cost_description' => 'Dhanmondhi',
            ]
        ];

        foreach ($items as $item) {
            Cost::create($item);
        }
    }
}
