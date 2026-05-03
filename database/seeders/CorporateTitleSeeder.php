<?php

namespace Database\Seeders;

use App\Models\admin\Ctitle;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CorporateTitleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            [
                'name' => 'Chief Executive Officer (CEO)',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Chief Operating Officer (COO)',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Chief Financial Officer (CFO)',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Chief Marketing Officer (CMO)',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Chief Technology Officer (CTO)',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'President',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Executive President',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Senior Vice President',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Vice President',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Assistant Vice President',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Associate Vice President',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Chief Audit Executive (CAE)',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Chief Procurement Officer (CPO)',
                'salary_id' => Null,
                'is_top' => Null,
            ],
            [
                'name' => 'Chief Risk Officer (CRO)',
                'salary_id' => Null,
                'is_top' => Null,
            ]
        ];

        foreach ($items as $item) {
            Ctitle::create($item);
        }
    }
}
