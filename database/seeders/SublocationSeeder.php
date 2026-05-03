<?php

namespace Database\Seeders;

use App\Models\admin\SubLocation;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SublocationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            [
                'location_id' => 2,
                'name' => 'Dhanmondhi',
                'head_of_sub_location' => 'Mr. X',
            ],
            [
                'location_id' => 1,
                'name' => 'Khilgaon',
                'head_of_sub_location' => 'Mss. Y',
            ]
        ];

        foreach ($items as $item) {
            SubLocation::create($item);
        }
    }
}
