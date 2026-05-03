<?php

namespace Database\Seeders;

use App\Models\admin\Relation;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RelationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            'Father',
            'Mother',
            'Son',
            'Daughter',
            'Husband',
            'Wife',
            'Brother',
            'Sister',
            'Grandfather',
            'Grandmother',
            'Grandson',
            'Uncle',
            'Aunt',
            'Nephew',
            'Niece',
            'Cousins',
            'Son-in-Law',
            'Brother-in-law',
            'Sister-in-law',
            'Stepfather',
            'Stepmother',
            'Stepdaughter',
            'Stepson',
        ];
        foreach ($items as $item) {
            Relation::create([
                'name' => $item,
            ]);
        }
    }
}
