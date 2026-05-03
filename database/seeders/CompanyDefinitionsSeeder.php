<?php

namespace Database\Seeders;

use App\Models\admin\CompanyDefinition;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CompanyDefinitionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         $definitions = [
            'Group / Holding Company',
            'Company / Legal Entity',
            'Division / Sector',
            'Department',
            'Branch / Office',
            'Team / Unit',
            'Cost Center',
            'Profit Center',
        ];

        foreach ($definitions as $index => $label) {
            CompanyDefinition::create([
                'id' => $index + 1, // আইডি ১ থেকে শুরু হবে
                'label_name' => $label,
                'status' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
