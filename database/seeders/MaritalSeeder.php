<?php

namespace Database\Seeders;

use App\Models\admin\Marital;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MaritalSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            'Single',
            'Married',
            'Widowed',
            'Divorced',
            'Separated',
            'Registered',
        ];
        foreach ($items as $item) {
            Marital::create([
                'name' => $item,
            ]);
        }
    }
}
