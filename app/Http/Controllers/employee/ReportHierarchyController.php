<?php

namespace App\Http\Controllers\employee;

use App\Http\Controllers\Controller;
use App\Models\admin\CompanyHierarchy;
use App\Models\admin\Ctitle;
use App\Models\admin\Designation;
use App\Models\admin\Employee;
use App\Models\admin\ReportHierarchy;
use App\Models\employee\Reporting;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportHierarchyController extends Controller
{

    /** 
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Reporting Hierarchy-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Reporting Hierarchy-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Reporting Hierarchy-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Reporting Hierarchy-Delete'], ['only' => ['destroy']]);
    }

    public function index(Request $request)
    {
        $data['employees'] = Employee::with('ctitle')->get();
        $data['users'] = User::get();
        $data['reportings'] = Reporting::with('employee:id,first_name,last_name,employee_id')->get();

        if ($request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Employee/Reporting/Index', $data);
        }
    }
    public function reportingSubmit(Request $request) {}
    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $data['employees'] = Employee::select('id','user_id','first_name','last_name','employee_id','employee_details')->get();
        $assignedUserIds = Employee::pluck('user_id');
        $data['users'] = User::whereIn('id', $assignedUserIds)->get();
        $data['reportings'] = Reporting::with(relations: 'employee')->get();
        // dd($data['employees']);

        // Decode the employee_details and add designation_id and designation_name to the employee data
        foreach ($data['employees'] as $employee) {
            $employeeDetails = json_decode($employee->employee_details, true); // Decode the JSON string

            // Get the designation_id from the decoded JSON
            $employee->designation_id = $employeeDetails['designation_id'] ?? null;

            // Fetch the designation name based on the designation_id
            if ($employee->designation_id) {
                $designation = Designation::find($employee->designation_id);
                $employee->designation_name = $designation ? $designation->name : null; // Assign the designation name
            }
        }

        if ($request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Employee/Reporting/Create', $data);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        // cat_id, sub_cat_id, entry_user_id, employee_id, direct_subordinates_id, indirect_subordinates_id, supervisor_id
        // $data = $request->all();
        // dd($request->all());
        $data = [];

        $data['cat_id'] = $request->cat_id ?? null;
        $data['sub_cat_id'] = $request->sub_cat_id ?? null;
        $data['entry_user_id'] = auth()->user()->id;
        $data['created_by'] = auth()->user()->id;
        $data['employee_id'] = $request->employee_id ?? null;
        $data['direct_subordinates_id'] = isset($request->direct_subordinates_id) ? implode(',', $request->direct_subordinates_id) : null;
        $data['indirect_subordinates_id'] = isset($request->indirect_subordinates_id) ? implode(',', $request->indirect_subordinates_id) : null;
        $data['supervisor_id'] = isset($request->supervisor_id) ? implode(',', $request->supervisor_id) : null;

        $data['status'] = $request->status ?? 1;

        // dd($data);
        Reporting::create($data);

        return redirect()->route('reporting.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(ReportHierarchy $reportHierarchy)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, $id)
    {
        $data['reportings'] = Reporting::findOrFail($id);
        $data['designations'] = Designation::get();
        $data['employees'] = Employee::select('id','first_name','last_name','employee_id','employee_details')->skip(1) // Skip the first row
        ->take(PHP_INT_MAX)->get();
        $data['users'] = User::get();
        // dd($data['employees']);

        // Decode the employee_details and add designation_id and designation_name to the employee data
        foreach ($data['employees'] as $employee) {
            $employeeDetails = json_decode($employee->employee_details, true); // Decode the JSON string

            // Get the designation_id from the decoded JSON
            $employee->designation_id = $employeeDetails['designation_id'] ?? null;

            // Fetch the designation name based on the designation_id
            if ($employee->designation_id) {
                $designation = Designation::find($employee->designation_id);
                $employee->designation_name = $designation ? $designation->name : null; // Assign the designation name
            }
        }
        // dd( $data['reportings']);

        

        if ($request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Employee/Reporting/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Reporting $reporting)
    {
        // dd($request->all());
        $data = [];

        $data['cat_id'] = $request->cat_id ?? null;
        $data['sub_cat_id'] = $request->sub_cat_id ?? null;
        $data['entry_user_id'] = auth()->user()->id;
        $data['updated_by'] = auth()->user()->id;
        $data['employee_id'] = $request->employee_id ?? null;
        $data['direct_subordinates_id'] = isset($request->direct_subordinates_id) ? implode(',', $request->direct_subordinates_id) : null;
        $data['indirect_subordinates_id'] = isset($request->indirect_subordinates_id) ? implode(',', $request->indirect_subordinates_id) : null;
        $data['supervisor_id'] = isset($request->supervisor_id) ? implode(',', $request->supervisor_id) : null;

        $data['status'] = $request->status ?? 1;

        // dd($data);
        $reporting->update($data);

        return redirect()->route('reporting.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ReportHierarchy $reportHierarchy,$id)
    {
        $reportHierarchy = ReportHierarchy::find($id);

        if ($reportHierarchy) {
            $reportHierarchy->deleted_by = auth()->user()->id;
            $reportHierarchy->save();
            $reportHierarchy->delete();
            
            return redirect()->route('reporting.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('reporting.index')
            ->with('error', 'Data not found');
    }

    public function reporting(Request $request)
    {
        $data['reportings'] = Reporting::get();
        $data['employees'] = Employee::with('designation')->get();
        $data['designations'] = Designation::get();

        if ($request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('OrgChart/Reporting', $data);
        }
    }
}
