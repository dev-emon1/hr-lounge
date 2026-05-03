<?php

namespace App\Models\admin;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Label extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];

    protected $casts = [
        'column_name' => 'array', // Cast JSON to an array
        'status' => 'array', // Cast JSON to an array
        'mandatory' => 'array', // Cast JSON to an array
        'mobile' => 'array', // Cast JSON to an array
    ];
}

