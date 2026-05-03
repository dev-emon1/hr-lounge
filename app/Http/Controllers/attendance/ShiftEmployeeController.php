<?php

namespace App\Http\Controllers\attendance;

use App\Http\Controllers\Controller;
use App\Models\admin\Employee;
use App\Models\attendance\Shift_group;
use App\Models\attendance\ShiftEmployee;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ShiftEmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $data['shiftEmployees'] = ShiftEmployee::with('shiftGroup')->get(); 
        $data['employees'] = Employee::select('employee_id', 'first_name', 'last_name')->get()->keyBy('employee_id');; 

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Attendance/ShiftEmployee/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $data['shiftGroups'] = Shift_group::get();
        $data['employees'] = Employee::with('ctitle')->get();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Attendance/ShiftEmployee/Create', $data);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        $shiftGroupId = $request->input('shift_group_id');
        $employeeIds = $request->input('employee_id');
        // $employeeIds['created_by'] =  auth()->user()->id;
        foreach ($employeeIds as $employeeId) {
            ShiftEmployee::create([
                'shift_group_id' => $shiftGroupId,
                'employee_id' => $employeeId,
                'created_by' => auth()->user()->id,
            ]);
        }
        
        return redirect()->route('shift-employee.index')->with('success', 'Create data successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(ShiftEmployee $shiftEmployee)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(ShiftEmployee $shiftEmployee ,Request $request)
    {
        $data['shiftEmployee'] = $shiftEmployee;
        $data['shiftGroups'] = Shift_group::get();
        $data['employees'] = Employee::with('ctitle')->get();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Attendance/ShiftEmployee/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, ShiftEmployee $shiftEmployee)
    {
        // $shiftEmployee['updated_by'] = auth()->user()->id;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ShiftEmployee $shiftEmployee,$id)
    {
        // $shiftEmployee->delete();

        // return redirect()->route('shift-group.index')->with('success', 'Data Trashted successfully');
   
        $shiftEmployee = ShiftEmployee::find($id);

        if ($shiftEmployee) {
            $shiftEmployee->deleted_by = auth()->user()->id;
            $shiftEmployee->save();
            $shiftEmployee->delete();
            
            return redirect()->route('shift-employee.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('shift-employee.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['shiftgroups'] = ShiftEmployee::onlyTrashed()->get();
        // dd( $data['shiftgroups']);
        return Inertia::render('Attendance/ShiftGroup/Trash', $data);
    }

    public function restore($id)
    {
        $shiftEmployee = ShiftEmployee::onlyTrashed()->find($id);
        // dd($shiftEmployee);

        $shiftEmployee->restore();
        return redirect()->route('shift-group.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $shiftEmployee = ShiftEmployee::onlyTrashed()->find($id);
        // dd($shiftEmployee);

        $shiftEmployee->forceDelete();
        return redirect()->route('shift-group.trash')->with('success', 'Data Deleted Successfully');
    }
}
