<?php

namespace Database\Seeders;

use App\Models\admin\Religion;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ReligionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            'Islam',
            'Christianity',
            'Hinduism',
            'Buddhism',
        ];
        foreach ($items as $item) {
            Religion::create([
                'name' => $item,
            ]);
        }
    }
}
