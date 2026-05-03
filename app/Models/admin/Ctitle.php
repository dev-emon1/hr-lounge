<?php

namespace App\Models\admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Ctitle extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];

    public function salarygrade()
    {
        return $this->belongsTo(Salarygrade::class,'salary_id');
    }
    public function designation()
    {
        return $this->hasMany(Designation::class,'corporate_title_id');
    }
    public function employee()
    {
        return $this->hasMany( Employee::class, 'ctitle_id');
    }
}
