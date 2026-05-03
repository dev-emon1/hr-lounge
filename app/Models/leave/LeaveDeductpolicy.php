<?php

namespace App\Models\leave;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class LeaveDeductpolicy extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];
}
