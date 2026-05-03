<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\admin\CompanyDefinition;
use App\Models\admin\CompanyHierarchy;
use App\Models\admin\Employee;
use App\Models\admin\OrgChart;
use App\Models\employee\Reporting;
use Illuminate\Contracts\Database\Query\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class OrgChartController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Org Chart-Read'], ['only' => ['index', 'show']]);
        // $this->middleware(['permission:Org Chart-Company Structure'], ['only' => ['index', 'show']]);
        // $this->middleware(['permission:Org Chart-Reporting Hierarchy'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Org Chart-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Org Chart-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Org Chart-Delete'], ['only' => ['destroy']]);
    }
    // public function index(Request $request)
    // {
    //     $data['employees'] = Employee::get();
    //     $data['company_hierarchy'] = CompanyHierarchy::get();
    //     $data['definitions'] = CompanyDefinition::get();

    //     // dd($section);

    //     if ($request->is('api/*') || $request->wantsJson())  {
    //         return response()->json($data);
    //     } else {
    //         return Inertia::render('OrgChart/OrgChart', $data);
    //     }
    // }

    public function index(Request $request)
    {
        // $employees = Employee::get();
        // $employees = Employee::select('id', 'sub_cat_id', 'employee_id', 'user_id', 'join_date', 'first_name', 'last_name', 'workstation_details', 'status')->get()->slice(1);
        $definitions = CompanyDefinition::where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();
        $company_hierarchy = CompanyHierarchy::where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();
        $employees = Employee::select('id', 'employee_id', 'user_id', 'first_name', 'last_name', 'workstation_details', 'status')->where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();

        // Initialize counters
        $counts = [
            'companies' => [],
            'sections' => [],
            'departments' => [],
            'subdepartments' => [],
            'teams' => [],
        ];

        // Iterate through the employees and calculate the counts
        foreach ($employees as $employee) {
            $workstationDetails = $employee->workstation_details;

            // Check if workstation_details exists and is an array
            if (is_array($workstationDetails)) {
                // Group by company
                if (isset($workstationDetails['company_id'])) {
                    $counts['companies'][$workstationDetails['company_id']] =
                        ($counts['companies'][$workstationDetails['company_id']] ?? 0) + 1;
                }

                // Group by section
                if (isset($workstationDetails['group_id'])) {
                    $counts['sections'][$workstationDetails['group_id']] =
                        ($counts['sections'][$workstationDetails['group_id']] ?? 0) + 1;
                }

                // Group by department
                if (isset($workstationDetails['department_id'])) {
                    $counts['departments'][$workstationDetails['department_id']] =
                        ($counts['departments'][$workstationDetails['department_id']] ?? 0) + 1;
                }

                // Group by sub-department
                if (isset($workstationDetails['subdepartment_id'])) {
                    $counts['subdepartments'][$workstationDetails['subdepartment_id']] =
                        ($counts['subdepartments'][$workstationDetails['subdepartment_id']] ?? 0) + 1;
                }

                // Group by team
                if (isset($workstationDetails['team_id'])) {
                    $counts['teams'][$workstationDetails['team_id']] =
                        ($counts['teams'][$workstationDetails['team_id']] ?? 0) + 1;
                }
            }
        }

        // Add the counts to the data array
        $data = [
            'employees' => $employees,
            'company_hierarchy' => $company_hierarchy,
            'definitions' => $definitions,
            'counts' => $counts,
        ];
        // dd($data);

        // Return the data as JSON or via Inertia view
        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('OrgChart/OrgChart', $data);
        }
    }


    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // $data['created_by'] = auth()->user()->id;
    }

    /**
     * Display the specified resource.
     */
    public function show(OrgChart $orgChart)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(OrgChart $orgChart)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, OrgChart $orgChart)
    {
        // $data['updated_by'] = auth()->user()->id;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(OrgChart $orgChart,$id)
    {
        // $orgChart = OrgChart::find($id);

        // if ($orgChart) {
        //     $orgChart->deleted_by = auth()->user()->id;
        //     $orgChart->save();
        //     $orgChart->delete();
            
        //     return redirect()->route('users.index')
        //         ->with('success', 'Data Trashted Successfully');
        // }    

        // return redirect()->route('users.index')
        //     ->with('error', 'Data not found');
    }
}
