<?php

namespace Database\Seeders;

use App\Models\admin\Attachment;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AttachmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            'Picture',
            'CV/Resume',
            'Birth Certificate',
            'Naturalization Certificate',
            'Passport',
            'Driving License',
            'National ID',
            'Social Insurance Number',
            'Tax Identification Number',
            'National Insurance Number',
            'OHIP Education Certificate',
            'Transcript',
            'Utility Bill',
        ];

        foreach ($items as $item) {
            Attachment::create([
                'name' => $item,
            ]);
        }
    }
}
