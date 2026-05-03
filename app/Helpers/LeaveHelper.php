<?php

use App\Models\leave\LeaveApplication;
use App\Models\leave\LeaveEntitlement;
use App\Models\leave\LeaveType;
use Carbon\Carbon;

function getLeaveBalance($employeeId, $leaveTypeId)
{
    $leaveType = LeaveType::findOrFail($leaveTypeId);

    // Get total entitled days
    // $entitled = LeaveEntitlement::whereHas('employees', function ($q) use ($employeeId) {
    //     $q->where('employee_id', $employeeId);
    // })
    //     ->where('leave_policy_id', $leaveType->leave_policy_id)
    //     ->first();
    $entitled = LeaveEntitlement::whereHas('employees', function ($q) use ($employeeId) {
        $q->where('leave_entitlement_employee.employee_id', $employeeId);
    })
        ->where('leave_policy_id', $leaveType->leave_policy_id)
        ->first();


    if (!$entitled) return 0;

    $entitledDays = $leaveType->leave_days ?? 0;

    // Get approved leaves
    $usedDays = LeaveApplication::where('employee_id', $employeeId)
        ->where('leave_type_id', $leaveTypeId)
        ->where('status', 'approved')
        ->get()
        ->sum(function ($leave) {
            return Carbon::parse($leave->end_date)->diffInDays(Carbon::parse($leave->start_date)) + 1;
        });

    return $entitledDays - $usedDays;
}
