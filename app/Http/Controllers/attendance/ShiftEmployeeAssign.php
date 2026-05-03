<?php

namespace App\Http\Controllers\attendance;

use App\Http\Controllers\Controller;
use App\Models\admin\CompanyDefinition;
use App\Models\admin\CompanyHierarchy;
use App\Models\admin\Employee;
use App\Models\attendance\Shift;
use App\Models\attendance\Shift_group;
use App\Models\attendance\ShiftEmployee;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ShiftEmployeeAssign extends Controller
{

    function __construct()
    {
        $this->middleware(['permission:Shift Employee Assign-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Shift Employee Assign-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Shift Employee Move-Move'], ['only' => ['move']]);
    }
    //
    public function index(Request $request) {
        $data['shiftGroups'] = Shift_group::with('shifts')->get();
        $data['shift_employees'] = ShiftEmployee::with([
            'shift',
            'shiftGroup',
            'employee'
        ])->get();
        // dd($data);
        $id = auth()->user()->id;
        $data['employees'] = Employee::where('client_id', $id)->select('id', 'employee_id', 'user_id', 'first_name', 'last_name', 'workstation_details', 'status')->orderBy('id', 'DESC')->get();
        return Inertia::render('Attendance/EmployeeRoster/TestRoster', $data);
    }
    

    public function create(Request $request)
    {
        $data['company_hierarchy'] = CompanyHierarchy::with('companydef')->get();
        $data['Company_def'] = CompanyDefinition::all();
        return Inertia::render('Attendance/EmployeeRoster/Create', $data);
    }

    public function store(Request $request)
    {
        $request->validate([
            'employee_id' => 'required|array|min:1',
            'employee_id.*' => 'exists:employees,id',
            'shift_id' => 'required|exists:shifts,id',
            'shift_group_id' => 'required|exists:shift_groups,id',
        ]);
        // dd($request->all());
        
        // $shift = ShiftEmployee::create($request->all());
        // $shift['created_by'] =auth()->user()->id;
        // Assign Employees based on selection
        foreach ($request->employee_id as $employeeId) {
            $shiftEmployee = new ShiftEmployee();
            $shiftEmployee->employee_id = $employeeId;
            $shiftEmployee->shift_id = $request->shift_id;
            $shiftEmployee->shift_group_id = $request->shift_group_id;
            $shiftEmployee->created_by = auth()->user()->id;
            $shiftEmployee->save();
        }
        return redirect()->back()->with('success', 'Employee Assigning in Shift successfully.');
    }
    public function update(Request $request,)
    {
        dd($request->all());
        // $shiftEmployeeRoster['updated_by'] = auth()->user()->id;
    }



    
    public function destroy(ShiftEmployee $shiftEmployeeRoster ,$id)
    {  
    //
    }
    public function move(Request $request)
    {
        $request->validate([
            'employee_id' => 'required|array|min:1',
            'employee_id.*' => 'exists:shift_employees,id',
            'shift_id' => 'required|exists:shifts,id',
            'shift_group_id' => 'required|exists:shift_groups,id',
            'specific_period' => 'required|string',
            'from_date' => 'nullable|date',
            'to_date' => 'nullable|date',
        ]);
        // dd($request->all());
        foreach ($request->employee_id as $employeeId) {
            $shiftEmployee = ShiftEmployee::find($employeeId);
            if ($shiftEmployee) {
                $shiftEmployee->shift_group_id = $request->shift_group_id;
                $shiftEmployee->shift_id = $request->shift_id;
                $shiftEmployee->specific_period = $request->specific_period;
                $shiftEmployee->from_date = $request->from_date;
                $shiftEmployee->to_date = $request->to_date;
                $shiftEmployee->save();
            }
        }
        // $shiftEmployeeRoster = ShiftEmployee::findOrFail($id);
        // $shiftEmployeeRoster->shift_id = $request->shift_id;
        // $shiftEmployeeRoster->shift_group_id = $request->shift_group_id;
        // $shiftEmployeeRoster->save();
        return redirect()->back()->with('success', 'Shift Employee Roster updated successfully.');
    }
}
