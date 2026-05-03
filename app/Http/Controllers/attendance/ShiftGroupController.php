<?php

namespace App\Http\Controllers\attendance;

use App\Http\Controllers\Controller;
use App\Models\admin\Designation;
use App\Models\admin\Employee;
use App\Models\attendance\Shift;
use App\Models\attendance\Shift_group;
use App\Models\attendance\ShiftEmployee;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ShiftGroupController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Shift Group-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Shift Group-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Shift Group-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Shift Group-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['shiftgroups'] = Shift_group::get();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Attendance/ShiftGroup/Index', $data);
        }
    }


    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        // Get all employee IDs from ShiftEmployee table
        $shiftEmployeeIds = ShiftEmployee::select('employee_id')->pluck('employee_id')->toArray();

        // Get employees excluding those already present in ShiftEmployee
        $data['employees'] = Employee::with('ctitle')->whereNotIn('employee_id', $shiftEmployeeIds)->get();

        // dd($data['employees']);

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Attendance/ShiftGroup/Create', $data);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        $request->validate([
            'name' => 'required|string|max:255|unique:shift_groups',
        ]);

        $data = $request->all();
        $data['created_by'] =  auth()->user()->id;

        $sift_group = Shift_group::create($data);
        // $name = $request->input('name');
        // $check = Shift_group::where('name', $name)->first();
        // // dd($check);
        // if (!$check) {
        // } else {
        //     return redirect()->back()->withErrors(['name' => 'This Name Already Exist']);
        // }

        // $employeeIds = $request->input('employee_id');

        // foreach ($employeeIds as $employeeId) {
        //     ShiftEmployee::create([
        //         'shift_group_id' => $sift_group->id,
        //         'employee_id' => $employeeId,
        //     ]);
        // }
        return redirect()->route('shift-group.index')->with('success', 'Create data successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(Shift_group $shift_group)
    {
        $data['shift_group'] = $shift_group;
        $singleIds = ShiftEmployee::select('employee_id')->where('shift_group_id', $shift_group->id)->pluck('employee_id')->toArray();
        $shiftEmployeeIds = ShiftEmployee::select('employee_id')->pluck('employee_id')->toArray();
        // Get employees excluding those already present in ShiftEmployee
        $data['employees'] = Employee::with('ctitle')
            ->whereIn('employee_id', $singleIds)
            ->orWhereNotIn('employee_id', $shiftEmployeeIds)
            ->get();
        $data['shift_employees'] = ShiftEmployee::where('shift_group_id', $shift_group->id)->with('employee')->get();
        // dd( $data['shift_employees']);
        return Inertia::render('Attendance/ShiftGroup/Show', $data);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Shift_group $shift_group, Request $request)
    {

        // Get all employee IDs from ShiftEmployee table
        $singleIds = ShiftEmployee::select('employee_id')->where('shift_group_id', $shift_group->id)->pluck('employee_id')->toArray();
        $shiftEmployeeIds = ShiftEmployee::select('employee_id')->pluck('employee_id')->toArray();
        // Get employees excluding those already present in ShiftEmployee
        $data['employees'] = Employee::with('ctitle')
            ->whereIn('employee_id', $singleIds)
            ->orWhereNotIn('employee_id', $shiftEmployeeIds)
            ->get();
        $data['shift_employees'] = ShiftEmployee::where('shift_group_id', $shift_group->id)->get();
        $data['designations'] = Designation::select('name')->get();
        $data['shift_group'] = $shift_group;

        // dd($data['employees']);

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Attendance/ShiftGroup/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Shift_group $shift_group)
    {
        $data = $request->all();
        // $data['updated_by'] = auth()->user()->id;
        // Update the shift group
        $shift_group->update($data);

        $employeeIds = $request->input('employee_id');
        // dd($employeeIds);

        if (is_array($employeeIds) && !empty($employeeIds)) {
            // Get the current employees associated with the shift group
            $currentEmployeeIds = ShiftEmployee::where('shift_group_id', $shift_group->id)->pluck('employee_id')->toArray();

            // Find employees to remove (those that are in the current list but not in the new list)
            $employeesToRemove = array_diff($currentEmployeeIds, $employeeIds);

            // Find employees to add (those that are in the new list but not in the current list)
            $employeesToAdd = array_diff($employeeIds, $currentEmployeeIds);

            // Remove employees that are no longer selected
            ShiftEmployee::whereIn('employee_id', $employeesToRemove)->where('shift_group_id', $shift_group->id)->forceDelete();

            // Insert or update the selected employees
            foreach ($employeesToAdd as $employeeId) {
                ShiftEmployee::updateOrCreate([
                    'shift_group_id' => $shift_group->id,
                    'employee_id' => $employeeId,
                    'updated_by' =>auth()->user()->id
                   
                ]);
            }
        }


        return redirect()->route('shift-group.index')->with('success', 'Data updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Shift_group $shift_group,$id)
    {
        // dd($shift_group);
        $shift_group = Shift_group::find($id);

        if ($shift_group) {
            $shift_group->deleted_by = auth()->user()->id;
            $shift_group->save();
            $shift_group->delete();
            
            return redirect()->route('shift-group.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('shift-group.index')
            ->with('error', 'Data not found');
   
    }
    public function trash()
    {
        $data['shiftgroups'] = Shift_group::onlyTrashed()->get();
        // dd( $data['shiftgroups']);
        return Inertia::render('Attendance/ShiftGroup/Trash', $data);
    }

    public function restore($id)
    {
        $Shift_group = Shift_group::onlyTrashed()->find($id);
        // dd($Shift_group);

        $Shift_group->restore();
        return redirect()->route('shift-group.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $Shift_group = Shift_group::onlyTrashed()->find($id);
        // dd($Shift_group);

        $Shift_group->forceDelete();
        return redirect()->route('shift-group.trash')->with('success', 'Data Deleted Successfully');
    }
}
