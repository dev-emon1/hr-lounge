<?php

namespace App\Models\admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Salarygrade extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];

    public function currency()
    {
        return $this->belongsTo(Currency::class);
    }

    public function designation()
    {
        return $this->hasMany(Designation::class,'salary_grade_id');
    }
    

}
