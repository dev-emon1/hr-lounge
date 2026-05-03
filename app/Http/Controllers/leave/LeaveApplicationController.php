<?php

namespace App\Http\Controllers\leave;

use App\Http\Controllers\Controller;
use App\Models\admin\Employee;
use App\Models\attendance\ShiftEmployee;
use App\Models\attendance\ShiftSchedule;
use App\Models\leave\LeaveApplication;
use App\Models\leave\LeaveEntitlement;
use App\Models\leave\LeavePolicy;
use App\Models\leave\LeaveType;
use Carbon\CarbonPeriod;
use Illuminate\Http\Request;
use Carbon\Carbon;
use Inertia\Inertia;


class LeaveApplicationController extends Controller
{

    // function __construct()
    // {
    //     // Admin/Manager Leave Application
    //     $this->middleware(['permission:LeaveApplication-Read'], ['only' => ['index', 'show']]);
    //     $this->middleware(['permission:LeaveApplication-Create'], ['only' => ['create', 'store']]);
    //     $this->middleware(['permission:LeaveApplication-Edit'], ['only' => ['edit', 'update']]);
    //     // Self Service Leave Application
    //     $this->middleware(['permission:MyLeaveApplication-Read'], ['only' => ['index', 'show']]);
    //     $this->middleware(['permission:MyLeaveApplication-Create'], ['only' => ['create', 'store']]);
    //     $this->middleware(['permission:MyLeaveApplication-Delete'], ['only' => ['destroy']]);
    // }

    // Admin/Manager Leave Application Methods
    public function index()
    {
        // LeaveApplication::select('id', 'employee_id', 'leave_type_id', 'start_date', 'end_date', 'status', 'days')->get();
        // This method can be used to display a list of leave applications
        return "List of leave applications";
    }
    public function create()
    {
        $id = auth()->user()->id;
        $LeaveAplication = LeaveApplication::where('client_id', $id)->get();

        // dd($LeaveAplication->toArray());
        $leaveTypes = LeaveType::with('policy')->get();
        // dd($leaveTypes->toArray());
        $LeaveEntitlement = LeaveEntitlement::with('leavePolicy', 'employees')->get();
        // dd($LeaveEntitlement->toArray());
        $entitledEmployees = Employee::whereHas('leaveEntitlements', function ($q) use ($id) {
            $q->where('client_id', $id);
        })->select('id', 'employee_id', 'first_name', 'last_name', 'workstation_details', 'status')->get();
        return Inertia::render('Leave_Application/leaveApplication', [
            'employees' => $entitledEmployees,
            'LeaveEntitlement' => $LeaveEntitlement,
            'leaveTypes' => $leaveTypes,
            'LeaveAplication' => $LeaveAplication,
        ]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'coveringEmployee' => 'required|exists:employees,id',
            'leaveType' => 'required|exists:leave_types,id',
            'fromDate' => 'required|date',
            'toDate' => 'required|date',
            'reasonForLeave' => 'nullable|string|max:255',
        ]);
        // dd($request->all());

        $start = Carbon::parse($request->fromDate);
        $end = Carbon::parse($request->toDate);
        $period = CarbonPeriod::create($start, $end);
        // dd($period->toArray());
        $employee = Employee::where('id', $request->coveringEmployee)->select('first_name', 'last_name')->first();
        $fullName = trim("{$employee->first_name} {$employee->last_name}");

        // Get shift & schedule
        $shift = ShiftEmployee::where('employee_id', $request->coveringEmployee)->first();
        if (!$shift) return back()->withErrors(['No shift assigned to this employee.']);

        $shiftSchedule = ShiftSchedule::where('shift_id', $shift->shift_id)->first();
        if (!$shiftSchedule) return back()->withErrors(['No shift schedule found.']);
        // dd($shiftSchedule->toArray());
        $offDays = json_decode($shiftSchedule->off_days, true) ?? [];

        // dd($offDays);
        $leavePolicy = LeaveType::findOrFail($request->leaveType);

        // Leave Days Count Logic
        $totalDays = 0;
        foreach ($period as $date) {
            $isWeekend = in_array($date->dayOfWeek, [Carbon::SATURDAY, Carbon::SUNDAY]);
            $isHoliday = in_array($date->format('d-m-Y'), $offDays);
            // dd($date->dayOfWeek, $isHoliday, $isWeekend);

            if (
                (!$isHoliday || ($isHoliday && $leavePolicy->include_holiday == 1)) &&
                (!$isWeekend || ($isWeekend && $leavePolicy->include_weekend == 1))
            ) {
                $totalDays++;
            }
            // dd($period->toArray());
        }

        // dd($totalDays);
        // Consecutive Limit
        if ($leavePolicy->consecutive_limit && $totalDays > $leavePolicy->limit_leave_days) {
            return back()->withErrors([$fullName . ' ' . 'Leave exceeds allowed' . ' ' . $leavePolicy->limit_leave_days . ' ' . 'days consecutive limit.']);
        }
        // Preceding/Succeeding Weekend/Holiday Checks
        $weekendDays = [Carbon::SATURDAY, Carbon::SUNDAY];
        // dd($weekendDays);
        $startIsWeekend = in_array($start->dayOfWeek, $weekendDays);
        // dd($startIsWeekend);
        $endIsWeekend = in_array($end->dayOfWeek, $weekendDays);
        $startIsHoliday = in_array($start->toDateString(), $offDays);
        $endIsHoliday = in_array($end->toDateString(), $offDays);
        // dd($startIsWeekend, $endIsWeekend, $startIsHoliday, $endIsHoliday);

        if ($startIsWeekend && !$leavePolicy->allow_preceding_weekend) {
            return back()->withErrors([$fullName . 'Leave cannot start on a weekend.']);
        }
        if ($startIsHoliday && !$leavePolicy->allow_preceding_holiday) {
            return back()->withErrors([$fullName . 'Leave cannot start on a holiday.']);
        }
        if ($endIsWeekend && !$leavePolicy->allow_succeeding_weekend) {
            return back()->withErrors([$fullName . 'Leave cannot end on a weekend.']);
        }
        if ($endIsHoliday && !$leavePolicy->allow_succeeding_holiday) {
            return back()->withErrors([$fullName . 'Leave cannot end on a holiday.']);
        }

        // Pending Leave Conflict
        $hasPending = LeaveApplication::where('employee_id', $request->coveringEmployee)
            ->where('status', 'pending')
            ->exists();

        if (!$leavePolicy->allow_without_approval && $hasPending) {
            return back()->withErrors([$fullName . ' ' . 'already have a pending leave application.']);
        }

        // Balance Check
        $balance = getLeaveBalance($request->coveringEmployee, $request->leaveType);
        // dd($balance);

        if ($balance < $totalDays && !$leavePolicy->allow_advance_leave) {
            return back()->withErrors(['Insufficient leave balance and advance leave not allowed.']);
        }

        // dd($balance, $totalDays, $leavePolicy->allow_advance_leave);

        // Save the application
        LeaveApplication::create([
            'employee_id' => $request->coveringEmployee,
            'client_id' => auth()->user()->id,
            'leave_type_id' => $request->leaveType,
            'start_date' => $start,
            'end_date' => $end,
            'days' => $totalDays,
            'reason' => $request->reasonForLeave,
            'attachment' => $request->file('attachment') ? $request->file('attachment')->store('leave_attachments') : null,
            'status' => 'pending',
            'created_by' => auth()->id(),
        ]);

        return redirect()->back()->with('success', 'Leave application submitted successfully.');
    }

    // public function show($id)
    // {
    //     // dd($request->coveringEmployee);
    //     $start = Carbon::parse($request->fromDate);
    //     $end = Carbon::parse($request->toDate);
    //     $period = CarbonPeriod::create($start, $end);
    //     dd($period->toArray());
    //     $shift = ShiftEmployee::where('employee_id', $request->coveringEmployee)->first();

    //     if (!$shift) {
    //         return response()->json(['error' => 'No shift assigned to this employee'], 404);
    //     }

    //     $shiftIds = $shift->shift_id;
    //     $shiftSchedule = ShiftSchedule::where('shift_id', $shiftIds)->first();

    //     if (!$shiftSchedule) {
    //         return response()->json(['error' => 'No shift schedule found for this shift'], 404);
    //     }

    //     // Decode off_days from JSON string to array
    //     $offDays = json_decode($shiftSchedule->off_days, true); // true to get array
    //     // dd($offDays);

    //     $totalDays = 0;
    //     foreach ($period as $date) {
    //         $isWeekend = in_array($date->dayOfWeek, [Carbon::SATURDAY, Carbon::SUNDAY]);
    //         $isHoliday = in_array($date->toDateString(), $offDays);

    //         if (
    //             (!$isHoliday || ($isHoliday && $leavePolicy->include_holiday)) &&
    //             (!$isWeekend || ($isWeekend && $leavePolicy->include_weekend))
    //         ) {
    //             $totalDays++;
    //         }
    //     }

    //     // ✅ Consecutive Limit
    //     if ($leavePolicy->consecutive_limit && $totalDays > $leavePolicy->consecutive_limit) {
    //         return back()->withErrors(['Leave exceeds allowed consecutive limit.']);
    //     }

    //     // ✅ Preceding/Succeeding Weekend/Holiday
    //     $startDayOfWeek = $start->dayOfWeek;
    //     $endDayOfWeek = $end->dayOfWeek;
    //     $startIsWeekend = in_array($startDayOfWeek, [Carbon::SATURDAY, Carbon::SUNDAY]);
    //     $endIsWeekend = in_array($endDayOfWeek, [Carbon::SATURDAY, Carbon::SUNDAY]);
    //     $startIsHoliday = in_array($start->toDateString(), $offDays);
    //     $endIsHoliday = in_array($end->toDateString(), $offDays);

    //     if ($startIsWeekend && !$leavePolicy->allow_preceding_weekend) {
    //         return back()->withErrors(['Leave cannot start on a weekend.']);
    //     }
    //     if ($startIsHoliday && !$leavePolicy->allow_preceding_holiday) {
    //         return back()->withErrors(['Leave cannot start on a holiday.']);
    //     }
    //     if ($endIsWeekend && !$leavePolicy->allow_succeeding_weekend) {
    //         return back()->withErrors(['Leave cannot end on a weekend.']);
    //     }
    //     if ($endIsHoliday && !$leavePolicy->allow_succeeding_holiday) {
    //         return back()->withErrors(['Leave cannot end on a holiday.']);
    //     }

    //     // ✅ Previous Pending Application
    //     $hasPending = LeaveApplication::where('employee_id', $request->coveringEmployee)
    //         ->where('status', 'pending')->exists();
    //     if (!$leavePolicy->allow_without_previous_approval && $hasPending) {
    //         return back()->withErrors(['You already have a pending application.']);
    //     }

    //     // ✅ Balance & Advance Leave Check
    //     $balance = getLeaveBalance($request->coveringEmployee, $request->leaveType); // implement this helper
    //     if ($balance < $totalDays && !$leavePolicy->allow_advance_leave) {
    //         return back()->withErrors(['Insufficient leave balance and advance leave not allowed.']);
    //     }

    //     // This method can be used to display a specific leave application
    //     return "Details of leave application with ID: $id";
    // }
    public function edit($id)
    {
        // This method can be used to show a form for editing a specific leave application
        return "Form to edit leave application with ID: $id";
    }
    public function update(Request $request, $id)
    {
        // This method can be used to update a specific leave application
        $request->validate([
            'leave_type' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'reason' => 'nullable|string|max:255',
        ]);

        // Logic to update the leave application
        return "Leave application with ID: $id updated successfully";
    }
    public function destroy($id)
    {
        // This method can be used to delete a specific leave application
        // Logic to delete the leave application
        return "Leave application with ID: $id deleted successfully";
    }

    // Self Service My Leave Application Methods
    public function myLeaves()
    {
        $user_id = auth()->id(); // shortcut for auth()->user()->id
        $emp = Employee::where('user_id', $user_id)->select('id')->first();

        if (!$emp) {
            return []; // or handle case where employee record doesn't exist
        }

        $myLeaves = LeaveApplication::where('employee_id', $emp->id)
            ->with(['employee', 'leaveType', 'approvedBy'])
            ->select('id', 'employee_id', 'leave_type_id', 'start_date', 'end_date', 'status', 'days')
            ->get();

        return Inertia::render('Leave_Application/MyLeaves', [
            'myLeaves' => $myLeaves,
        ]);
    }

    public function myApply()
    {
        // This method can be used to show a form for applying for leave
        return Inertia::render('Leave_Application/MyApply');
    }
    public function myApplySave(Request $request)
    {
        $validated = $request->validate([
            'leave_type' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'reason' => 'nullable|string|max:255',
        ]);
        // Logic to save the leave application
        return redirect()->back()->with('success', 'Leave application submitted successfully.');
    }
    // Self Service Team Leave Application Methods
    public function myTeamLeaves()
    {
        // This method can be used to display leave applications of team members
        return "List of team members' leave applications";
    }

    public function myTeamApplicationSave(Request $request)
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'leave_type' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'reason' => 'nullable|string|max:255',
        ]);
        // Logic to save the team member's leave application
        return redirect()->back()->with('success', 'Team member leave application submitted successfully.');
    }

    // Approval Methods
    public function myTeamApprove($id)
    {
        // This method can be used to approve a team member's leave application
        return "Team member's leave application with ID: $id approved successfully";
    }
    public function approve($id)
    {
        // Logic to approve a leave application
        return "Leave application with ID: $id approved successfully";
    }
    public function reject($id)
    {
        // Logic to reject a leave application
        return "Leave application with ID: $id rejected successfully";
    }
    public function pending()
    {
        // Logic to display pending leave applications
        return "List of pending leave applications";
    }
    public function history()
    {
        // Logic to display leave application history
        return "History of leave applications";
    }
    public function statistics()
    {
        // Logic to display leave application statistics
        return "Statistics of leave applications";
    }
    public function search(Request $request)
    {
        // Logic to search leave applications based on criteria
        $query = $request->input('query');
        return "Search results for: $query";
    }
    public function filter(Request $request)
    {
        // Logic to filter leave applications based on criteria
        $filter = $request->input('filter');
        return "Filtered leave applications based on: $filter";
    }
    public function export(Request $request)
    {
        // Logic to export leave applications data
        $format = $request->input('format', 'csv'); // Default to CSV
        return "Exporting leave applications in $format format";
    }
    public function import(Request $request)
    {
        // Logic to import leave applications data
        $file = $request->file('leave_applications');
        if ($file) {
            // Process the file
            return "Leave applications imported successfully from file: " . $file->getClientOriginalName();
        }
        return "No file uploaded for import";
    }
    public function notifications()
    {
        // Logic to display notifications related to leave applications
        return "Notifications related to leave applications";
    }
    public function settings()
    {
        // Logic to manage leave application settings
        return "Settings for leave applications";
    }
    public function reports()
    {
        // Logic to generate reports related to leave applications
        return "Reports related to leave applications";
    }
    public function dashboard()
    {
        // Logic to display a dashboard for leave applications
        return "Dashboard for leave applications";
    }
    public function logs()
    {
        // Logic to display logs related to leave applications
        return "Logs of leave application activities";
    }
    public function reminders()
    {
        // Logic to set or display reminders for leave applications
        return "Reminders for leave applications";
    }
    public function approvals()
    {
        // Logic to manage leave application approvals
        return "Leave application approvals management";
    }
}
