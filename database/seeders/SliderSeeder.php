<?php

namespace Database\Seeders;

use App\Models\admin\Slider;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;

class SliderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            ['title' => 'Independence Hall','image' => '172328053521.jpg','description' => 'The Second Continental Congress convened in Philadelphia on May 10, 1775. This time it met in the Pennsylvania State House, or Independence Hall, as it is now called. It was in this building that the Declaration of Independence was signed.'],
            ['title' => 'Colosseum','image' => '172328058352.jpg','description' => 'The Colosseum was the scene of thousands of hand-to-hand combats between gladiators, of contests between men and animals, and of many larger combats, including mock naval engagements.'],
            ['title' => 'Lalbagh Fort','image' => 'assets/images/slider/3.jpg','description' => 'The Lalbagh Fort is the most important Mughal monument in Bangladesh. It was initially designed as a riverine fortress-palace, the construction of which was initiated in 1678, during the viceroyalty of Bengal under Prince Azam Shah'],
        ];
        foreach ($items as $item) {


            Slider::create([
                'title' => $item['title'],
                'image' => $item['image'],
                'description' => $item['description'],
            ]);
        }

    }
}
