<?php

namespace Database\Seeders;

use App\Models\leave\HolidayType;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class HolidayTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            [
                'name' => 'Working Day',
                'description' => 'Working Day',
                'type' => 'working_day',
                'display_color' => '#008000',
                'exclude_in_leave' => 0,
                'repeat_when_export' => 0,
                'status' => 1,
                'created_by' => Null,
            ],
            [
                'name' => 'Weekend Day',
                'description' => 'Weekend Day',
                'type' => 'full_day_holiday',
                'display_color' => '#FF0000',
                'exclude_in_leave' => 0,
                'repeat_when_export' => 0,
                'status' => 1,
                'created_by' => Null,
            ],
            ];

        foreach ($items as $item) {
            HolidayType::create($item);
        }
    
    }
}
