<?php

namespace App\Http\Controllers\leave;

use App\Http\Controllers\Controller;
use App\Models\admin\CompanyHierarchy;
use App\Models\admin\Employee;
use App\Models\leave\CalendarGroup;
use App\Models\leave\LeaveEntitlement;
use App\Models\leave\LeavePolicy;
use App\Models\leave\LeaveType;
use App\Models\leave\LeaveYear;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LeaveEntitlementController extends Controller
{
    public function index()
    {
        // Logic to retrieve and display leave entitlements
        $leaveEntitlements = LeaveEntitlement::with(['employees', 'leaveYear', 'leavePolicy'])->get();
        return Inertia::render('Leave_Entitlement/Index');
    }
    public function create()
    {
        // Logic to show form for creating a new leave entitlement
        $id = auth()->user()->id;
        $year = LeaveYear::all();
        $CGroup = CalendarGroup::all();
        $leavePolicy = LeavePolicy::all();
        $entitledEmployees = Employee::whereHas('leaveEntitlements', function ($q) use ($id) {
            $q->where('client_id', $id);
        })->select('id', 'employee_id', 'first_name', 'last_name', 'workstation_details', 'status')->get();
        // Get employees who are not entitled to any leave entitlements
        $employee = Employee::where('client_id', $id)
            ->whereNotIn('id', function ($query) {
                $query->select('employee_id')
                    ->from('leave_entitlement_employee');
            })
            ->select('id', 'employee_id', 'user_id', 'first_name', 'last_name', 'workstation_details', 'status')
            ->orderBy('id', 'DESC')
            ->get();


        // dd($employee->toArray());

        return Inertia::render('Leave_Entitlement/Create', [
            'year' => $year,
            'CGroup' => $CGroup,
            'leavePolicy' => $leavePolicy,
            'company_hierarchies' => CompanyHierarchy::select('id', 'company_definition_id', 'hierarchy_name')->get(),
            'employee' => $employee,
            'entitledEmployees' => $entitledEmployees,
        ]);
    }
    public function store(Request $request)
    {
        // Logic to store a new leave entitlement
        $id = auth()->user()->id;
        // Validate and save the data
        $request->validate([
            'employees' => 'required|exists:employees,id',
            'leave_year_id' => 'required|exists:leave_years,id',
            'leave_policy_id' => 'required|exists:leave_policies,id',
        ]);
        // dd($request->all());
        $LeaveEntitlement = LeaveEntitlement::create([
            'client_id' => $id,
            'leave_year_id' => $request->leave_year_id,
            'leave_policy_id' => $request->leave_policy_id,
            'calendar_group_id' => $request->calendar_group_id,
            'eligibility_criteria' => $request->eligibility_criteria ?? true,
            'created_by' => auth()->user()->id,
        ]);
        LeaveType::where('leave_policy_id', $request->leave_policy_id)->get();

        // Attach employees to the entitlement with entitled_days in pivot
        foreach ($request->employees as $employee_id) {
            $LeaveEntitlement->employees()->attach($employee_id, [
                // 'entitled_days' => json_encode($entitledDays),
                'created_by' => $id,
            ]);
        }
        return redirect()->route('leaveEntitlement.index')->with('success', 'Leave entitlement created successfully.');
    }
    public function edit($id)
    {
        // Logic to show form for editing an existing leave entitlement
        $id = auth()->user()->id;
        return Inertia::render('Leave_Entitlement/Edit', compact('id'));
    }
    public function update(Request $request, $id)
    {
        // Logic to update an existing leave entitlement
        $id = auth()->user()->id;
        // Validate and save the data
        return redirect()->route('leaveEntitlement.index')->with('success', 'Leave entitlement updated successfully.');
    }
    public function destroy($id)
    {
        // Logic to delete an existing leave entitlement
        return redirect()->route('leaveEntitlement.index')->with('success', 'Leave entitlement deleted successfully.');
    }
    public function show($id)
    {
        // Logic to show details of a specific leave entitlement
        return view('leave.entitlements.show', compact('id'));
    }
    public function approve($id)
    {
        // Logic to approve a leave entitlement
        return redirect()->route('leaveEntitlement.index')->with('success', 'Leave entitlement approved successfully.');
    }
    public function reject($id)
    {
        // Logic to reject a leave entitlement
        return redirect()->route('leaveEntitlement.index')->with('success', 'Leave entitlement rejected successfully.');
    }
    public function cancel($id)
    {
        // Logic to cancel a leave entitlement
        return redirect()->route('leaveEntitlement.index')->with('success', 'Leave entitlement canceled successfully.');
    }
    public function restore($id)
    {
        // Logic to restore a deleted leave entitlement
        return redirect()->route('leaveEntitlement.index')->with('success', 'Leave entitlement restored successfully.');
    }
    public function forceDelete($id)
    {
        // Logic to permanently delete a leave entitlement
        return redirect()->route('leaveEntitlement.index')->with('success', 'Leave entitlement permanently deleted successfully.');
    }
    public function filter(Request $request)
    {
        // Logic to filter leave entitlements based on criteria
        return view('leaveEntitlement.index');
    }
}
