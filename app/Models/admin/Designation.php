<?php

namespace App\Models\admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Designation extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];
    public function salarygrade()
    {
        return $this->belongsTo(Salarygrade::class,'salary_grade_id');
    }
    public function ctitle()
    {
        return $this->belongsTo(Ctitle::class,'corporate_title_id');
    }
    public function pdesignation()
    {
        return $this->belongsTo(Designation::class, 'designation_id');
    }

}
