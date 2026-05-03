<?php

namespace App\Http\Controllers\attendance;

use App\Http\Controllers\Controller;
use App\Models\admin\Blood;
use App\Models\admin\CompanyHierarchy;
use App\Models\admin\Department;
use App\Models\admin\Designation;
use App\Models\admin\Employee;
use App\Models\attendance\Attendance;
use App\Models\attendance\Shift;
use App\Models\attendance\Shift_group;
use App\Models\attendance\ShiftEmployee;
use App\Models\attendance\ShiftSchedule;
use App\Models\leave\CalendarGroup;
use App\Models\leave\HolidayCalendar;
use App\Models\leave\LeaveApplication;
use App\Models\leave\LeaveGroup;
use App\Models\OverTime\OverTime;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use DateTime;

class AttendanceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    function __construct()
    {
        // $this->middleware(['permission:Attendance-Read'], ['only' => ['index', 'show']]);
        // $this->middleware(['permission:Attendance-Create'], ['only' => ['create', 'store']]);
        // $this->middleware(['permission:Attendance-Edit'], ['only' => ['edit', 'update']]);
        // $this->middleware(['permission:Attendance-Delete'], ['only' => ['destroy']]);

        $this->middleware(['permission:Bulk Manual Attendance-ManualEntry'], ['only' => ['adjustAttendance', 'adjustAttendanceSave']]);
        $this->middleware(['permission:My In & Out-List'], ['only' => ['viewMyAttendance']]);
        $this->middleware(['permission:My In & Out-ManualEntry'], ['only' => ['myAttendance', 'mymanual']]);
        $this->middleware(['permission:My Team In & Out-List'], ['only' => ['myTeamAttendance']]);
        $this->middleware(['permission:My Team In & Out-ManualEntry'], ['only' => ['create', 'store']]);
    }

    public function index(Request $request)
    {
        $data['attendances'] = Attendance::with('employee')
            ->where('created_by', auth()->user()->id)
            // ->orWhere('created_by', null)
            ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Attendance/Attendance/Index', $data);
        }
    }
    // My Team Menual (View)
    public function myTeamAttendance()
    {
        $userId = auth()->user()->id;
        // dd($userId);
        $employees = Employee::where('client_id', $userId)->select('id', 'first_name', 'last_name', 'employee_id', 'image')->skip(1)->take(PHP_INT_MAX)->get();
        // $attendances = Attendance::with( 'employee')->get();
        $attendances = Attendance::with(['employee.shiftEmployee.shift'])->get();

        $shiftEmployees = ShiftEmployee::with(['shiftGroup', 'shift', 'employee'])->get();


        // dd($attendances);
        return Inertia::render('Attendance/Attendance/MyTeamAttendance', [
            'employees' => $employees,
            'shiftEmployees' => $shiftEmployees,
            'attendances' => $attendances,
        ]);
    }
    /**
     * Show the form for creating a new resource.
     */
    // My Team Menual (Entry Form)
    public function create()
    {
        $userId = auth()->user()->id;
        // dd($userId);
        $employees = Employee::where('client_id', $userId)->select('id', 'first_name', 'last_name', 'employee_id', 'image')->get();
        // $employees = Employee::where('client_id', $userId)->select('id', 'first_name', 'last_name', 'employee_id', 'image')->skip(1)->take(PHP_INT_MAX)->get();
        // dd($employees);
        // $shiftEmployees = ShiftEmployee::with('shiftGroup', 'employee')->get();
        $shiftEmployees = ShiftEmployee::with(['shiftGroup', 'shift', 'employee'])->get();

        // dd($shiftEmployees);
        return Inertia::render('Attendance/Attendance/Create', [
            'employees' => $employees,
            'shiftEmployees' => $shiftEmployees,
        ]);
    }


    /**
     * Store a newly created resource in storage.
     */
    // My Team Menual (Store)
    public function store(Request $request)
    {
        // dd($request->all());
        $data = [];
        $data = $request->all();
        $employeeId = $data['employee_id'];
        // dd($employeeId);
        // Validate incoming data 
        $validatedData = $request->validate([
            'in_date' => 'array',
            'in_time' => 'array',
            'in_time' => 'array',
            'out_date' => 'array',
            'out_time' => 'array',
            'reason' => 'array'
        ]);
        $employee = Employee::where('id', $employeeId)
            ->select('id', 'first_name', 'last_name', 'employee_id', 'client_id')
            ->first();
        $client_id = $employee->client_id;
        $ShiftEmployee = ShiftEmployee::where('employee_id', $employeeId)->with('shift')->first();
        $shift_id = $ShiftEmployee->shift->id ?? null;
        // dd($shift_id);
        $absenceJson = $ShiftEmployee->shift->absence;
        $absenceData = json_decode($absenceJson, true);
        $overtimeJson = $ShiftEmployee->shift->overtime;
        $overtimeData = json_decode($overtimeJson, true);
        // dd($overtimeData);

        $shift = [
            'start_time' => $ShiftEmployee->shift->start_time ?? null,
            'end_time' => $ShiftEmployee->shift->end_time ?? null,
            'min_pre' => $overtimeData['min_pre'] ?? null, // Minimum pre-overtime start_time in hours
            'min_post' => $overtimeData['min_post'] ?? null, // Minimum post-overtime end_time in hours
            'max_pre' => $overtimeData['max_pre'] ?? null, // Maximum pre-overtime start_time in hours
            'max_post' => $overtimeData['max_post'] ?? null, // Maximum pre-overtime end_time in hours
            'late' => $absenceData['late_margin'] ?? null,
            'absence' => $absenceData['absent_time'] ?? null,
        ];
        // dd($shift);
        // Process each date entry 
        foreach ($validatedData['in_time'] as $date => $inTime) {
            if (!$inTime || !$shift['start_time'] || !$shift['late'] || !$shift['absence']) {
                continue;
            }
            // Check if attendance already exists for this date
            $existingAttendance = Attendance::where('employee_id', $employeeId)
                ->where('date', $date)
                ->first();

            if ($existingAttendance) {
                continue; // Skip if attendance already exists
            }
            // Normalize time to H:i:s 
            if (strlen($inTime) === 5) $inTime .= ':00';

            $inTimeCarbon = Carbon::createFromFormat('H:i:s', $inTime);

            // Then check other statuses
            if ($inTimeCarbon < Carbon::parse($shift['late'])) {
                $attendanceStatus = 'present';
            } elseif ($inTimeCarbon < Carbon::parse($shift['absence'])) {
                $attendanceStatus = 'late';
            } else {
                $attendanceStatus = 'absent';
            }

            // dd('Overtime record created successfully.');

            Attendance::create([
                'employee_id' => $employeeId,
                'client_id' => $client_id,
                'in_date' => $validatedData['in_date'][$date] ?? $date,
                'in_time' => $inTime,
                'out_date' => $validatedData['out_date'][$date] ?? $date,
                'out_time' => $validatedData['out_time'][$date] ?? null,
                'reason' => $validatedData['reason'][$date] ?? null,
                'date' => $date,
                'attendance_status' => $attendanceStatus,
                'created_by' => auth()->id(),
            ]);
            // Continue if no out_time
            $outTime = $validatedData['out_time'][$date] ?? null;
            if (!$outTime) continue;
            if (strlen($outTime) === 5) $outTime .= ':00';

            try {
                $outTimeCarbon = Carbon::createFromFormat('H:i:s', $outTime);
            } catch (\Exception $e) {
                continue;
            }

            $startTime = Carbon::createFromFormat('H:i:s', $shift['start_time']);
            $endTime = Carbon::createFromFormat('H:i:s', $shift['end_time']);

            $min_pre = $shift['min_pre'] ?? '00:00';
            $min_post = $shift['min_post'] ?? '00:00';

            $minPreTime = Carbon::createFromFormat('H:i', $min_pre);
            $minPostTime = Carbon::createFromFormat('H:i', $min_post);

            $adjustedStartTime = $startTime->copy()->subMinutes($minPreTime->hour * 60 + $minPreTime->minute);
            $adjustedEndTime = $endTime->copy()->addMinutes($minPostTime->hour * 60 + $minPostTime->minute);

            // Create overtime record if valid
            if ($inTimeCarbon <= $adjustedStartTime || $outTimeCarbon >= $adjustedEndTime) {
                $overtimeHours = 0;

                if ($inTimeCarbon <= $adjustedStartTime) {
                    $overtimeHours += $startTime->diffInMinutes($inTimeCarbon) / 60;
                }

                if ($outTimeCarbon >= $adjustedEndTime) {
                    $overtimeHours += $outTimeCarbon->diffInMinutes($endTime) / 60;
                }
                // dd($overtimeHours);
                if ($overtimeHours > 0) {
                    OverTime::create([
                        'employee_id' => $employeeId,
                        'shift_id' => $shift_id,
                        'client_id' => $client_id,
                        'date' => $validatedData['in_date'][$date] ?? $date,
                        'start_time' => $inTime,
                        'end_time' => $validatedData['out_time'][$date] ?? null,
                        'hours' => round($overtimeHours, 2),
                    ]);
                }
            }
        }

        return redirect()->route('my_team_attendance')->with('success', 'Attendance records created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Attendance $attendance)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Attendance $attendance)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Attendance $attendance)
    {
        // $attendance['updated_by'] = auth()->user()->id;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Attendance $attendance, $id)
    {
        $attendance = Attendance::find($id);

        if ($attendance) {
            $attendance->deleted_by = auth()->user()->id;
            $attendance->save();
            $attendance->delete();

            return redirect()
                ->route('attendance.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()
            ->route('attendance.index')
            ->with('error', 'Data not found');
    }

    public function menualCheckin(Request $request)
    {
        // $employees = Employee::select('id', 'first_name', 'last_name', 'employee_id')->get();

        return inertia('Attendance/Attendance/DropdownCheckbox');
    }
    // My In & Out List
    public function viewMyAttendance()
    {
        $userId = auth()->user()->id;
        $type = auth()->user()->type;
        // dd($type);
        if( $type == 1 ){
            return 'You are not employee ! You are Admin.';
        }
        $employee = Employee::where('user_id', $userId)
            ->select('id', 'first_name', 'last_name', 'employee_id', 'client_id')
            ->first();
        $employeeId = $employee->id;

        $attendance = Attendance::where('employee_id', $employeeId)->orderBy('id', 'DESC')->get();
        $shiftEmployees = ShiftEmployee::where('employee_id', $employeeId)->with('shift')->get();

        // dd($shiftEmployees);
        return Inertia::render('Attendance/Attendance/ViewMyAttendance', [
            'attendance' => $attendance,
            'shiftEmployees' => $shiftEmployees,
        ]);
    }

    // My In & Out Form
    public function myAttendance()
    {
        $userId = auth()->user()->id;
        // dd($userId);
        // Fetch employee associated with the current user
        $employee = Employee::where('user_id', $userId)
            ->select('id', 'first_name', 'last_name', 'employee_id', 'image')
            ->first();
        // dd($employee);

        // If no employee found, return or redirect as appropriate
        if (!$employee) {
            return redirect()->back()->withErrors(['message' => 'Employee record not found.']);
        }

        $empID = $employee->id;

        // Fetch necessary data
        $companies = CompanyHierarchy::where('company_definition_id', 2)->get();
        $departments = CompanyHierarchy::where('company_definition_id', 4)->get();
        $designations = Designation::select('id', 'name')->get();
        $shifts = Shift::with('shiftGroup', 'hierarchy')->get();

        // Fetch shift employee details
        $shiftEmployees = ShiftEmployee::with(['shiftGroup', 'shift', 'employee'])
            ->where('employee_id', $empID)
            ->get();
        // dd($shiftEmployees);

        // Return data to frontend
        return Inertia::render('Attendance/Attendance/MyAttendance', [
            'departments' => $departments,
            'designations' => $designations,
            'employees' => [$employee], // Single employee wrapped in array for consistency
            'companies' => $companies,
            'shiftEmployees' => $shiftEmployees,
            'shifts' => $shifts,
        ]);
    }
    public function mymanual(Request $request)
    {
        // dd($request->all());
        // Validate incoming data 
        $validatedData = $request->validate([
            'in_date' => 'array',
            'in_time' => 'array',
            'in_time' => 'array',
            'out_date' => 'array',
            'out_time' => 'array',
            'reason' => 'array'
        ]);
        $userId = auth()->user()->id;

        // Fetch employee associated with the current user 
        $employee = Employee::where('user_id', $userId)
            ->select('id', 'first_name', 'last_name', 'employee_id', 'client_id')
            ->first();
        $employeeId = $employee->id;
        $client_id = $employee->client_id;
        $ShiftEmployee = ShiftEmployee::where('employee_id', $employeeId)->with('shift')->first();

        $absenceJson = $ShiftEmployee->shift->absence;
        $absenceData = json_decode($absenceJson, true);
        $overtimeJson = $ShiftEmployee->shift->overtime;
        $overtimeData = json_decode($overtimeJson, true);
        // dd($overtimeData);

        $shift = [
            'start_time' => $ShiftEmployee->shift->start_time ?? null,
            'end_time' => $ShiftEmployee->shift->end_time ?? null,
            'min_pre' => $ShiftEmployee->shift->min_pre ?? null, // Minimum pre-overtime start_time in hours
            'min_post' => $ShiftEmployee->shift->min_post ?? null, // Minimum post-overtime end_time in hours
            'max_pre' => $ShiftEmployee->shift->max_pre ?? null, // Maximum pre-overtime start_time in hours
            'max_post' => $ShiftEmployee->shift->max_post ?? null, // Maximum pre-overtime end_time in hours
            'late' => $absenceData['late_margin'] ?? null,
            'absence' => $absenceData['absent_time'] ?? null,
        ];
        // dd($shift);
        // Process each date entry 
        foreach ($validatedData['in_time'] as $date => $inTime) {
            if (!$inTime || !$shift['start_time'] || !$shift['late'] || !$shift['absence']) {
                continue;
            }
            // Check if attendance already exists for this date
            $existingAttendance = Attendance::where('employee_id', $employeeId)
                ->where('date', $date)
                ->first();

            if ($existingAttendance) {
                continue; // Skip if attendance already exists
            }
            // Normalize time to H:i:s 
            if (strlen($inTime) === 5) $inTime .= ':00';

            $startTime = Carbon::createFromFormat('H:i:s', $shift['start_time']);
            $inTimeCarbon = Carbon::createFromFormat('H:i:s', $inTime);

            // Calculate pre-overtime minutes (default to 0 if null)
            $min_pre = $shift['min_pre'] ?? '00:00:00';
            $minPreTime = Carbon::createFromFormat('H:i:s', $min_pre);
            $preMinutes = ($minPreTime->hour * 60) + $minPreTime->minute;

            // Clone original start time to avoid modifying the original
            $adjustedStartTime = $startTime->copy()->subMinutes($preMinutes);

            // Now you can dd or use $adjustedStartTime as needed
            // dd($adjustedStartTime->format('H:i:s'));

            // Get difference in minutes
            // $diff = $inTimeCarbon->diffInMinutes($startTime, false); // false means it can return negative
            // dd($diff); // this is safe

            // Then check other statuses
            if ($inTimeCarbon < Carbon::parse($shift['late'])) {
                $attendanceStatus = 'present';
            } elseif ($inTimeCarbon < Carbon::parse($shift['absence'])) {
                $attendanceStatus = 'late';
            } else {
                $attendanceStatus = 'absent';
            }

            Attendance::create([
                'employee_id' => $employeeId,
                'client_id' => $client_id,
                'in_date' => $validatedData['in_date'][$date] ?? $date,
                'in_time' => $inTime,
                'out_date' => $validatedData['out_date'][$date] ?? $date,
                'out_time' => $validatedData['out_time'][$date] ?? null,
                'reason' => $validatedData['reason'][$date] ?? null,
                'date' => $date,
                'attendance_status' => $attendanceStatus,
                'created_by' => auth()->id(),
            ]);
        }

        return redirect()->route('view_my_attendance')->with('success', 'Attendance records created successfully.');
    }
    // public function getAbsentEmployees(Request $request)
    // {
    //     $month = $request->input('month'); // format: YYYY-MM
    //     $date = $request->input('date');   // format: YYYY-MM-DD
    //     $employeeId = $request->input('employee_id'); // optional

    //     $clientId = auth()->user()->id;

    //     // Get public holidays for the month
    //     $holidays = HolidayCalendar::where('client_id', $clientId)
    //         ->whereMonth('date', substr($month, 5, 2))
    //         ->whereYear('date', substr($month, 0, 4))
    //         ->pluck('date')->toArray();

    //     // Get all employees (or filter by employee_id)
    //     $employeesQuery = Employee::where('client_id', $clientId);
    //     if ($employeeId) {
    //         $employeesQuery->where('id', $employeeId);
    //     }
    //     $employees = $employeesQuery->get();

    //     // Generate all working days in the month (excluding weekends and holidays)
    //     $year = intval(substr($month, 0, 4));
    //     $mon = intval(substr($month, 5, 2));
    //     $daysInMonth = cal_days_in_month(CAL_GREGORIAN, $mon, $year);

    //     $workingDays = [];
    //     for ($d = 1; $d <= $daysInMonth; $d++) {
    //         $currentDate = date('Y-m-d', strtotime("$year-$mon-$d"));
    //         $dayOfWeek = date('N', strtotime($currentDate)); // 6=Saturday, 7=Sunday
    //         if (!in_array($currentDate, $holidays) && $dayOfWeek < 6) {
    //             $workingDays[] = $currentDate;
    //         }
    //     }

    //     $result = [];
    //     foreach ($employees as $emp) {
    //         $absentDays = [];
    //         foreach ($workingDays as $wd) {
    //             $hasAttendance = Attendance::where('employee_id', $emp->id)
    //                 ->whereDate('date', $wd)
    //                 ->exists();
    //             if (!$hasAttendance) {
    //                 $absentDays[] = $wd;
    //             }
    //         }
    //         if (count($absentDays)) {
    //             $result[] = [
    //                 'employee' => $emp,
    //                 'absent_days' => $absentDays,
    //             ];
    //         }
    //     }

    //     return response()->json($result);
    // }

    public function adjustAttendance(Request $request)
{
    $clientId = auth()->user()->id;
    // $date = $request->input('date') ?? now()->toDateString();

    // // যেসব employee এর attendance আছে
    // $attendanceEmployeeIds = Attendance::whereDate('date', $date)
    //     ->where('client_id', $clientId)
    //     ->pluck('employee_id');

    // if ($attendanceEmployeeIds->isNotEmpty()) {
    //     // যেসব employee এর attendance নাই
    //     $employees = Employee::whereNotIn('id', $attendanceEmployeeIds)
    //         ->where('client_id', $clientId)
    //         ->get();
    // } else {
    //     // কোনো attendance নাই, সব employee দেখাও
    // }
    $employees = Employee::where('client_id', $clientId)->get();

    return Inertia::render('Attendance/Attendance/BulkAttendance', [
        'employees'    => $employees,
        // 'selectedDate' => $date,
    ]);
}


    // $userId = auth()->user()->id;
    // $user = User::find($userId);
    // $ClientId = $user->client_id;
    // dd($ClientId);
    public function getAbsentEmployees(Request $request)
    {
        try {
            if (!auth()->check()) {
                return response()->json(['error' => 'Not authenticated'], 401);
            }
            $clientId = auth()->user()->id ?? 1;
            $today = Carbon::today();

            // 🟢 সব holiday JSON থেকে merge করা
            $holidayRecords = HolidayCalendar::where('is_active', true)->get();

            $calendarGroup_id = $holidayRecords->first()->calendar_group_id ?? null;

            $calendarGroup = CalendarGroup::where('id', $calendarGroup_id)
                ->where('status', 1)
                ->first();
            $weekMap = [
                'Monday'    => 1,
                'Tuesday'   => 2,
                'Wednesday' => 3,
                'Thursday'  => 4,
                'Friday'    => 5,
                'Saturday'  => 6,
                'Sunday'    => 7,
            ];

            $weekendDays = [];
            if ($calendarGroup && !empty($calendarGroup->weekend_days)) {
                $decoded = json_decode($calendarGroup->weekend_days, true);

                if (json_last_error() === JSON_ERROR_NONE && isset($decoded['weekend_days'])) {
                    foreach (array_keys($decoded['weekend_days']) as $dayName) {
                        if (isset($weekMap[$dayName])) {
                            $weekendDays[] = $weekMap[$dayName];
                        }
                    }
                }
            }

            // dd($weekendDays);
            $holidayRecords = HolidayCalendar::where('is_active', true)
                ->where('calendar_group_id', $calendarGroup_id)
                ->get();

            $holidays = [];
            foreach ($holidayRecords as $rec) {
                $days = json_decode($rec->holidays, true);
                if (is_array($days)) {
                    $holidays = array_merge($holidays, $days);
                }
            }

            // 🟢 সব কর্মী
            $employees = Employee::where('client_id', $clientId)->select('employee_id', 'first_name', 'last_name', 'direct_reporting', 'indirect_reporting', 'supervisor_reporting')->get();

            // 🟢 প্রথম attendance date বের করা (system start)
            $firstAttendance = Attendance::orderBy('in_date', 'asc')->value('in_date');
            // dd($firstAttendance);
            $startDate = $firstAttendance ? Carbon::parse($firstAttendance) : Carbon::parse('2025-01-01');

            $workingDays = [];
            $weekendCount = 0;

            for ($date = $startDate->copy(); $date->lte($today); $date->addDay()) {
                $currentDate = $date->format('Y-m-d');
                $dayOfWeek   = $date->dayOfWeekIso; // 1=Mon ... 7=Sun

                if (in_array($dayOfWeek, $weekendDays)) {
                    $weekendCount++; // 👉 weekend দিন হলে বাড়াবো
                    continue;
                }

                if (!in_array($currentDate, $holidays)) {
                    $workingDays[] = $currentDate;
                }
            }

            dd([
                'total_days'   => $today->diffInDays($startDate) + 1,
                'weekends'     => $weekendCount,
                'holidays'     => count($holidays),
                'working_days' => count($workingDays),
            ]);

            $result = [];
            foreach ($employees as $emp) {
                $absentDays = [];

                foreach ($workingDays as $wd) {
                    // 🟢 যদি Approved leave থাকে তবে বাদ দিন
                    $onLeave = LeaveApplication::where('employee_id', $emp->id)
                        ->where('status', 'approved')
                        ->whereDate('start_date', '<=', $wd)
                        ->whereDate('end_date', '>=', $wd)
                        ->exists();

                    if ($onLeave) {
                        continue;
                    }

                    // 🟢 Attendance আছে কি না (in_date দিয়ে)
                    $hasAttendance = Attendance::where('employee_id', $emp->id)
                        ->whereDate('in_date', $wd)
                        ->exists();

                    if (!$hasAttendance) {
                        $absentDays[] = $wd;
                    }
                }

                if (count($absentDays)) {
                    $result[] = [
                        'employee'    => $emp,
                        'absent_days' => $absentDays,
                    ];
                }
            }
            dd($result);

            // return response()->json($result);
            if ($request->is('api/*') || $request->wantsJson()) {
                return response()->json($result);
            } else {
                return Inertia::render('Attendance/Attendance/BulkAttendance', [
                    'employees' => $result,
                    'selectedDate' => $today,
                ]);
            }
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
                'line'  => $e->getLine(),
                'file'  => $e->getFile(),
            ], 500);
        }
    }

    // public function adjustAttendance(Request $request)
    // {
    //     $date = request('date') ?? now()->toDateString();
    //     // dd($date);
    //     // Get employee IDs who have attendance on the selected date
    //     // $attendanceEmployeeIds = Attendance::whereDate('date', $date)->pluck('id');
    //     // // Get employees who don't have attendance
    //     // $employees = Employee::whereNotIn('id', $attendanceEmployeeIds)->where('client_id', auth()->user()->id)->get();
    //     $attendanceEmployeeIds = Attendance::whereDate('date', $date)->pluck('employee_id');
    //     // dd($attendanceEmployeeIds);
    //     // Get employees who don't have attendance
    //     $employees = Employee::whereNotIn('id', $attendanceEmployeeIds)
    //         ->where('client_id', auth()->user()->id)
    //         ->get();

    //     $attendance = Attendance::where('client_id', auth()->user()->id)->select('employee_id', 'date', 'in_time', 'out_time', 'in_date', 'out_date', 'reason')->get();
    //     // ShiftEmployee::where('client_id', auth()->user()->id)->with('shift')->get();
    //     // dd($employees);
    //     return Inertia::render('Attendance/Attendance/BulkAttendance', [
    //         'employees' => $employees,
    //         'selectedDate' => $date,
    //     ]);
    //     // return Inertia::render('Attendance/Attendance/AdjustAttendance', [
    //     //     'employees' => $employees,
    //     // ]);
    // }

    public function adjustAttendanceSave(Request $request)
    {
        // dd($request->all());
        $data = [];
        $data = $request->all();
        $employeeId = $data['employee_id'];
        // dd($employeeId);
        // Validate incoming data 
        $validatedData = $request->validate([
            'in_date' => 'array',
            'in_time' => 'array',
            'in_time' => 'array',
            'out_date' => 'array',
            'out_time' => 'array',
            'reason' => 'array'
        ]);
        $employee = Employee::where('id', $employeeId)
            ->select('id', 'first_name', 'last_name', 'employee_id', 'client_id')
            ->first();
        $client_id = $employee->client_id;

        // Process each date entry 
        foreach ($validatedData['in_time'] as $date => $inTime) {
            if (!$inTime) {
                continue;
            }
            // Check if attendance already exists for this date
            $existingAttendance = Attendance::where('employee_id', $employeeId)
                ->where('date', $date)
                ->first();

            if ($existingAttendance) {
                continue; // Skip if attendance already exists
            }
            // Normalize time to H:i:s 
            if (strlen($inTime) === 5) $inTime .= ':00';

            Attendance::create([
                'employee_id' => $employeeId,
                'client_id' => $client_id,
                'in_date' => $validatedData['in_date'][$date] ?? $date,
                'in_time' => $inTime,
                'out_date' => $validatedData['out_date'][$date] ?? $date,
                'out_time' => $validatedData['out_time'][$date] ?? null,
                'reason' => $validatedData['reason'][$date] ?? null,
                'date' => $date,
                'attendance_status' => 'present',
                'created_by' => auth()->id(),
            ]);
        }

        return redirect()->back()->with('success', 'Attendance records created successfully.');
    }
    public function missing(Request $request)
    {
        // dd('Route Hit', $request->all());
        $date = $request->input('date');

        $attendedEmployeeIds = Attendance::where('date', $date)->pluck('employee_id');

        $employees = Employee::whereNotIn('id', $attendedEmployeeIds)->where('client_id', auth()->user()->id)->get();

        return Inertia::render('Attendance/Attendance/AdjustAttendance', [
            'employees' => $employees,
            'selectedDate' => $date,
        ]);
    }

    public function weekend()
    {
        $group = LeaveGroup::get();
        return Inertia::render('Attendance/LeaveGroup/ValidationLeave', [
            'groups' => $group,
        ]);
    }

    public function storeWeekend(Request $request)
    {
        // dd($request->all());

        LeaveGroup::create([
            'name' => $request->name,
            'description' => $request->description,
            'starting_month' => $request->starting_month,
            'validate_with' => $request->validate_with,
        ]);
    }
}
