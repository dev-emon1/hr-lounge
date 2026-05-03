<?php

namespace App\Models\leave;

use App\Models\admin\Employee;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class LeaveYear extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];

    // public function employees()
    // {
    //     return $this->belongsToMany(Employee::class, 'leave_year_employee');
    // }

    public function employees()
    {
        return $this->belongsToMany(Employee::class, 'leave_year_employee', 'leave_year_id', 'employee_id');
    }
}
