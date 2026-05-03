<?php

namespace App\Imports;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class UsersImport implements ToModel ,WithHeadingRow
{
    /**
    * @param array $row
    *
    * @return \Illuminate\Database\Eloquent\Model|null
    */
    public function model(array $row)
    {
        // // Save the image and get the path
        // if (isset($row['image'])) {
        //     $imagePath = Storage::putFile('public/images', $row['image']);
        //     $imagePath = Storage::url($imagePath);
        // } else {
        //     $imagePath = null;
        // }
        // return new User([
        //     'name'     => $row['name'],
        //     'email'    => $row['email'],
        //     'password' => Hash::make($row['password']),
        //     'client_id'    => auth()->user()->id,
        // ]);
         // Check if the image URL or path is provided
        $imagePath = isset($row['image']) ? $row['image'] : null;

        return new User([
            'name'     => $row['name'],
            'email'    => $row['email'],
            'password' => Hash::make($row['password']),
            'client_id' => auth()->user()->id,
            'image'    => $imagePath,  // Save the image path or URL
        ]);

    }
}
