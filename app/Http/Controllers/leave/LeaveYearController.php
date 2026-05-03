<?php

namespace App\Http\Controllers\leave;

use App\Http\Controllers\Controller;
use App\Models\admin\CompanyDefinition;
use App\Models\admin\CompanyHierarchy;
use App\Models\admin\Employee;
use App\Models\leave\LeaveYear;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class LeaveYearController extends Controller
{

    // function __construct()
    // {
    //     $this->middleware(['permission:leaveYear-Read'], ['only' => ['index', 'show']]);
    //     $this->middleware(['permission:leaveYear-Create'], ['only' => ['create', 'store']]);
    //     $this->middleware(['permission:leaveYear-Edit'], ['only' => ['edit', 'update']]);
    //     $this->middleware(['permission:leaveYear-Delete'], ['only' => ['destroy']]);
    // }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $data['leaveYears'] = LeaveYear::get();
        // $leaveYears = LeaveYear::all();
        // dd($data);
        return Inertia::render('Leave/LeaveYear/Index', $data);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $id = auth()->user()->id;
        return Inertia::render('Leave/LeaveYear/Create', [
            'company_hierarchies' => CompanyHierarchy::select('id', 'company_definition_id', 'hierarchy_name')->get(),
            'employees' => Employee::where('client_id', $id)->select('id', 'employee_id', 'user_id', 'first_name', 'last_name', 'workstation_details', 'status')->orderBy('id', 'DESC')->get() // Get employees for selection
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        $id = auth()->user()->id;

        // Get all employees under the current client
        $emp_ids = Employee::where('client_id', $id)->pluck('id')->toArray();

        // Validate request data
        $request->validate([
            'year' => 'required|integer|unique:leave_years,year',
            'display_name' => 'nullable|string|max:255',
            'active_for_all' => 'boolean',
            'selected_employees' => 'boolean',
            'employees' => 'nullable|array',
        ]);

        // Create Leave Year record
        $leaveYear = LeaveYear::create([
            'year' => $request->year,
            'display_name' => $request->display_name,
            'active_for_all' => $request->active_for_all,
            'selected_employees' => $request->has('employees') ? true : false,
            'status' => $request->status,
            'created_by' => Auth::id(),
        ]);

        // Assign Employees based on selection
        if ($request->active_for_all) {
            $leaveYear->employees()->sync($emp_ids);
        } elseif (!empty($request->employees)) {
            $leaveYear->employees()->sync($request->employees);
        }

        return redirect()->route('leaveYear.index')->with('success', 'Leave Year added successfully!');
    }


    /**
     * Display the specified resource.
     */
    public function show(LeaveYear $leaveYear)
    {
        //
    }

    public function edit(LeaveYear $leaveYear)
    {
        $id = auth()->user()->id;
        return Inertia::render('Leave/LeaveYear/Edit', [
            'leaveYear' => $leaveYear,
            'company_hierarchies' => CompanyHierarchy::select('id', 'company_definition_id', 'hierarchy_name')->get(),
            'employees' => Employee::where('client_id', $id)
                ->select('id', 'employee_id', 'user_id', 'first_name', 'last_name', 'workstation_details', 'status')
                ->orderBy('id', 'DESC')->get(),
            'selectedEmployees' => $leaveYear->employees()->select('employees.id')->pluck('id'),


        ]);
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, LeaveYear $leaveYear)
    {
        // Debug the request data for troubleshooting
        // dd($request->selected_employees, $request->employees);
        // dd($request->all()); // Corrected this line

        $id = auth()->user()->id;

        // Get all employees under the current client
        $emp_ids = Employee::where('client_id', $id)->pluck('id')->toArray();

        // Validation
        $request->validate([
            'year' => 'required|integer|unique:leave_years,year,' . $leaveYear->id,
            'display_name' => 'nullable|string|max:255',
            'active_for_all' => 'boolean',
            'employees' => 'array',
        ]);

        // Update the leave year
        $leaveYear->update([
            'year' => $request->year,
            'display_name' => $request->display_name,
            'active_for_all' => $request->active_for_all,
            'selected_employees' => !$request->active_for_all, // Auto-set based on active_for_all
            'status' => $request->status,
            'updated_by' => Auth::id(),
        ]);

        // Assign Employees based on selection
        if ($request->active_for_all) {
            // Sync all employees if active_for_all is true
            $leaveYear->employees()->sync($emp_ids);
        } elseif (!empty($request->employees)) {
            // Sync selected employees
            $leaveYear->employees()->sync($request->employees);
        }

        // Redirect with success message
        return redirect()->route('leaveYear.index')->with('success', 'Leave Year updated successfully!');
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(LeaveYear $leaveYear)
    {
        $leaveYear->delete(); 
        return redirect()->route('leaveYear.index')->with('success', ' Data Trashted successfully');
    }

    public function trash()
    {
        $data['leaveYear'] = LeaveYear::onlyTrashed()->get();
        return Inertia::render('Leave/LeaveYear/Trash', $data);
    }

    public function restore($id)
    {
        $leaveYear = LeaveYear::onlyTrashed()->find($id);
        $leaveYear->restore();
        return redirect()->route('leaveYear.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $leaveYear = LeaveYear::onlyTrashed()->find($id);
        $leaveYear->forceDelete();
        return redirect()->route('leaveYear.trash')->with('success', 'Data Deleted Successfully');
    }
}
