<?php

namespace App\Models\admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class DesignationGroup extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];
}
