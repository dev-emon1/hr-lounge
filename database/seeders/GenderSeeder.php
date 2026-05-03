<?php

namespace Database\Seeders;

use App\Models\admin\Gender;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class GenderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            'Male',
            'Female',
            'Others',
        ];

        foreach ($items as $item) {
            Gender::create([
                'name' => $item,
            ]);
        }
    }
}
