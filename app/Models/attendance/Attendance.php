<?php

namespace App\Models\attendance;

use App\Models\admin\Employee;
use App\Models\daytype\DayType;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Attendance extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];

    public function employee()
    {
        return $this->belongsTo(Employee::class, 'employee_id', 'employee_id');
    }

    public function dayTypes()
    {
        return $this->belongsTo(DayType::class, 'attendance_status', 'id');
    }
    
}
