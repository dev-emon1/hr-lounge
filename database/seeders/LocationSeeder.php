<?php

namespace Database\Seeders;

use App\Models\admin\Location;
use Illuminate\Database\Seeder;

class LocationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            [
                'location_name' => 'Dhaka',
                'abbreviation' => 'DHA',
                'telephone' => 'Null23456789',
                'fax' => 'Null23456789',
                'email' => 'info@dhaka.com',
                'url' => 'http://www.dhaka.com',
                'address' => 'Dhaka, Bangladesh',
                'country_id' => NULl,
                'state_id' => NULl,
                'city_id' => NULl,
                'time_zone_id' => NULl,
                'head' => 'Mr. X',
                'title_of_head' => 'Head',
                'administrator' => 'Mr. Y',
                'logo' => NULl,
            ],
            [
                'location_name' => 'Chittagong',
                'abbreviation' => 'CTG',
                'telephone' => '98765432Null',
                'fax' => '98765432Null',
                'email' => 'info@chittagong.com',
                'url' => 'http://www.chittagong.com',
                'address' => 'Chittagong, Bangladesh',
                'country_id' => NULl,
                'state_id' => NULl,
                'city_id' => NULl,
                'time_zone_id' => NULl,
                'head' => 'Mr. A',
                'title_of_head' => 'Head',
                'administrator' => 'Mr. B',
                'logo' => NULl,
            ]
        ];

        foreach ($items as $item) {
            Location::create($item);
        }
    }
}
