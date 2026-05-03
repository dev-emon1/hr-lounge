<?php

namespace App\Models\attendance;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ShiftBreak extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];
}
