<?php

namespace App\Models\admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Emcategory extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];
    public function emtype()
    {
        return $this->belongsTo(Emtype::class,'emtype_id');
    }
}
