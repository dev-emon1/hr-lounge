<?php

namespace Database\Seeders;

use App\Models\admin\Blood;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BloodGroup extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            'O-',
            'O+',
            'A-',
            'A+',
            'B-',
            'B+',
            'AB-',
            'AB+',
        ];

        foreach ($items as $item) {
            Blood::create([
                'name' => $item,
            ]);
        }
    }
}
