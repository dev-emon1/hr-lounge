<?php

namespace Database\Seeders;

use App\Models\daytype\DayType;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DayTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            [
                'short_name' => 'E',
                'full_name' => 'Early',
                'status' => 1,
                'created_by' => Null,
            ],
            [
                'short_name' => 'P',
                'full_name' => 'Present',
                'status' => 1,
                'created_by' => Null,
            ],
            [
                'short_name' => 'L',
                'full_name' => 'Late',
                'status' => 1,
                'created_by' => Null,
            ],
            [
                'short_name' => 'OT',
                'full_name' => 'Over Time',
                'status' => 1,
                'created_by' => Null,
            ],
            [
                'short_name' => 'SP',
                'full_name' => 'Special Permission',
                'status' => 1,
                'created_by' => Null,
            ],
            [
                'short_name' => 'A',
                'full_name' => 'Absent',
                'status' => 1,
                'created_by' => Null,
            ],
        ];

        foreach ($items as $item) {
            DayType::create($item);
        }
    }
}
