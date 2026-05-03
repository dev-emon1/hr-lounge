<?php

namespace App\Models\leave;

use App\Models\admin\Employee;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class LeaveEntitlement extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [];

    public function leavePolicy()
    {
        return $this->belongsTo(LeavePolicy::class, 'leave_policy_id');
    }
    // public function employee()
    // {
    //     return $this->belongsTo(Employee::class, 'employee_id');
    // }
    public function leaveYear()
    {
        return $this->belongsTo(LeaveYear::class, 'leave_year_id');
    }
    public function calendarGroup()
    {
        return $this->belongsTo(CalendarGroup::class, 'calendar_group_id');
    }

    public function employees()
    {
        return $this->belongsToMany(Employee::class, 'leave_entitlement_employee', 'leave_entitlement_id', 'employee_id');
    }
}
