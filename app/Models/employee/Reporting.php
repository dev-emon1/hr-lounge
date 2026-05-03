<?php

namespace App\Models\employee;

use App\Models\admin\Employee;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Reporting extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded  = [''];
    public function employee()
    {
        return $this->belongsTo(Employee::class,'employee_id');
    }

    // protected $casts = [
    //     'direct_subordinates_id' => 'array',
    //     'indirect_subordinates_id' => 'array',
    //     'supervisor_id' => 'array',
    // ];
}
