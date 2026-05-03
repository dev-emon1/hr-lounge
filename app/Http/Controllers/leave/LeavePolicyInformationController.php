<?php

namespace App\Http\Controllers\leave;

use App\Http\Controllers\Controller;
use App\Models\daytype\DayType;
use App\Models\leave\HolidayCalendar;
use App\Models\leave\LeaveAllocation;
use App\Models\leave\LeaveAvailPolicy;
use App\Models\leave\LeaveCarryForwardPolicy;
use App\Models\leave\LeavePolicy;
use App\Models\leave\LeaveType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LeavePolicyInformationController extends Controller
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
        // LeavePolicy
        // $policies = LeavePolicy::get();
        // // dd($policies);
        // return Inertia::render('Leave/LeavePolicy/Index', [
        //     'policies' => $policies,
        // ]);
    }
    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $id = auth()->user()->id;
        $leavePolicy = LeavePolicy::with('leaveType')->get();
        $dayTypes = DayType::where('status', 1)->get();
        // dd($dayTypes->toArray());
        return Inertia::render('Leave/LeavePolicy/LeavePolicy', [
            'leavePolicy' => $leavePolicy,
            'dayTypes' => $dayTypes
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'policy_info.name' => 'required|string|max:255',
            'policy_info.description' => 'nullable|string',
            'policy_info.is_active' => 'boolean',

            'leave_type.name' => 'required|string|max:255',
            'leave_type.description' => 'nullable|string',
            'leave_type.leave_credit' => 'required|string',
            'leave_type.calendar_type' => 'required|string',
            'leave_type.duration' => 'nullable|numeric',
            'leave_type.duration_unit' => 'nullable|string',
            'leave_type.calculation_after' => 'nullable|numeric',
            'leave_type.calculation_basis' => 'required|string',
            'leave_type.leave_for' => 'required|string',

            'allocation.based_on_doj' => 'boolean',
            'allocation.leave_status' => 'required|in:fixed,base_on_working_days',
            'allocation.dayType_id' => 'nullable|array',
            // 'allocation.dayType_id.*' => 'integer',
            'allocation.leave_days' => 'required|integer',
            'allocation.depends_on_service_length' => 'boolean',

            'avail.consecutive_limit_on_service_length' => 'boolean',
            'avail.consecutive_limit' => 'boolean',
            'avail.limit_leave_days' => 'nullable|integer',

            'avail.days_gap_between' => 'boolean',
            'avail.days_gap_limit' => 'nullable|integer',

            'avail.allow_without_approval' => 'boolean',
            'avail.allow_advance_leave' => 'boolean',
            'avail.include_weekend' => 'boolean',
            'avail.include_holiday' => 'boolean',
            'avail.allow_preceding_weekend' => 'boolean',
            'avail.allow_preceding_holiday' => 'boolean',
            'avail.allow_succeeding_weekend' => 'boolean',
            'avail.allow_succeeding_holiday' => 'boolean',

            'carry_forword.carry_forward_service_length' => 'boolean',
            'carry_forword.carry_forward' => 'boolean',
            'carry_forword.carry_forward_limit' => 'nullable|integer',
            'carry_forword.max_carry_forward_limit' => 'nullable|integer',
        ]);

        // Additional validation
        if ($validated['avail']['consecutive_limit'] && !isset($validated['avail']['limit_leave_days'])) {
            return back()->withErrors(['avail.limit_leave_days' => 'This field is required when Consecutive Limit is true.'])->withInput();
        }
        if ($validated['avail']['days_gap_between'] && !isset($validated['avail']['days_gap_limit'])) {
            return back()->withErrors(['avail.days_gap_limit' => 'This field is required when Days Gap Between is true.'])->withInput();
        }
        if ($validated['carry_forword']['carry_forward']) {
            if (!isset($validated['carry_forword']['carry_forward_limit'])) {
                return back()->withErrors(['carry_forword.carry_forward_limit' => 'This field is required when Carry Forward is true.'])->withInput();
            }
            if (!isset($validated['carry_forword']['max_carry_forward_limit'])) {
                return back()->withErrors(['carry_forword.max_carry_forward_limit' => 'This field is required when Carry Forward is true.'])->withInput();
            }
        }

        // Find or create the policy
        $policy = LeavePolicy::firstOrCreate(
            ['name' => $validated['policy_info']['name']],
            [
                'description' => $validated['policy_info']['description'] ?? null,
                'is_active' => $validated['policy_info']['is_active'] ?? false,
                'created_by' => auth()->id(),
            ]
        );

        // Prepare data for LeaveType
        $leaveData = [
            'leave_policy_id' => $policy->id,
            'name' => $validated['leave_type']['name'],
            'description' => $validated['leave_type']['description'] ?? null,
            'leave_credit' => $validated['leave_type']['leave_credit'],
            'calendar_type' => $validated['leave_type']['calendar_type'],
            'duration' => $validated['leave_type']['duration'] ?? null,
            'duration_unit' => $validated['leave_type']['duration_unit'] ?? null,
            'calculation_after' => $validated['leave_type']['calculation_after'] ?? null,
            'calculation_basis' => $validated['leave_type']['calculation_basis'],
            'leave_for' => $validated['leave_type']['leave_for'],

            'based_on_doj' => $validated['allocation']['based_on_doj'],
            'leave_status' => $validated['allocation']['leave_status'],
            'day_type_id' => $validated['allocation']['dayType_id'] ?? [],
            'leave_days' => $validated['allocation']['leave_days'],
            'for_every_days' => $validated['allocation']['for_every_days'] ?? 0,
            'depends_on_service_length' => $validated['allocation']['depends_on_service_length'],

            'consecutive_limit_on_service_length' => $validated['avail']['consecutive_limit_on_service_length'],
            'consecutive_limit' => $validated['avail']['consecutive_limit'],
            'limit_leave_days' => $validated['avail']['consecutive_limit'] ? $validated['avail']['limit_leave_days'] : null,
            'days_gap_between' => $validated['avail']['days_gap_between'],
            'days_gap_limit' => $validated['avail']['days_gap_between'] ? $validated['avail']['days_gap_limit'] : null,
            'allow_without_approval' => $validated['avail']['allow_without_approval'],
            'allow_advance_leave' => $validated['avail']['allow_advance_leave'],
            'include_weekend' => $validated['avail']['include_weekend'],
            'include_holiday' => $validated['avail']['include_holiday'],
            'allow_preceding_weekend' => $validated['avail']['allow_preceding_weekend'],
            'allow_preceding_holiday' => $validated['avail']['allow_preceding_holiday'],
            'allow_succeeding_weekend' => $validated['avail']['allow_succeeding_weekend'],
            'allow_succeeding_holiday' => $validated['avail']['allow_succeeding_holiday'],
            'hours_aodl' => $validated['avail']['hours_aodl'] ?? 0,

            'carry_forward_service_length' => $validated['carry_forword']['carry_forward_service_length'],
            'carry_forward' => $validated['carry_forword']['carry_forward'],
            'carry_forward_limit' => $validated['carry_forword']['carry_forward_limit'] ?? null,
            'max_carry_forward_limit' => $validated['carry_forword']['max_carry_forward_limit'] ?? null,
        ];

        LeaveType::create($leaveData);

        return redirect()->back()->with('success', 'Leave Policy created successfully!');
    }



    /**
     * Display the specified resource.
     */
    public function show(Request $request)
    {
        //
    }

    public function edit($id)
    {
        // dd($id);
    }

    public function update(Request $request, LeavePolicy $leavePolicy, LeaveType $leaveType)
    {
        $validated = $request->validate([
            'policy_info.name' => 'required|string|max:255',
            'policy_info.description' => 'nullable|string',
            'policy_info.is_active' => 'boolean',

            'leave_type.name' => 'required|string|max:255',
            'leave_type.description' => 'nullable|string',
            'leave_type.leave_credit' => 'required|string',
            'leave_type.calendar_type' => 'required|string',
            'leave_type.duration' => 'nullable|numeric',
            'leave_type.duration_unit' => 'nullable|string',
            'leave_type.calculation_after' => 'nullable|numeric',
            'leave_type.calculation_basis' => 'required|string',
            'leave_type.leave_for' => 'required|string',

            'allocation.based_on_doj' => 'boolean',
            'allocation.leave_status' => 'required|in:fixed,base_on_working_days',
            'allocation.dayType_id' => 'nullable|array',
            'allocation.leave_days' => 'required|integer',
            'allocation.for_every_days' => 'nullable|integer',
            'allocation.depends_on_service_length' => 'boolean',

            'avail.consecutive_limit_on_service_length' => 'boolean',
            'avail.consecutive_limit' => 'boolean',
            'avail.limit_leave_days' => 'nullable|integer',

            'avail.days_gap_between' => 'boolean',
            'avail.days_gap_limit' => 'nullable|integer',

            'avail.allow_without_approval' => 'boolean',
            'avail.allow_advance_leave' => 'boolean',
            'avail.include_weekend' => 'boolean',
            'avail.include_holiday' => 'boolean',
            'avail.allow_preceding_weekend' => 'boolean',
            'avail.allow_preceding_holiday' => 'boolean',
            'avail.allow_succeeding_weekend' => 'boolean',
            'avail.allow_succeeding_holiday' => 'boolean',
            'avail.hours_aodl' => 'nullable|numeric',

            'carry_forword.carry_forward_service_length' => 'boolean',
            'carry_forword.carry_forward' => 'boolean',
            'carry_forword.carry_forward_limit' => 'nullable|integer',
            'carry_forword.max_carry_forward_limit' => 'nullable|integer',
        ]);
        // dd($request->all());

        // Additional validation
        if ($validated['avail']['consecutive_limit'] && !isset($validated['avail']['limit_leave_days'])) {
            return back()->withErrors(['avail.limit_leave_days' => 'This field is required when Consecutive Limit is true.'])->withInput();
        }
        if ($validated['avail']['days_gap_between'] && !isset($validated['avail']['days_gap_limit'])) {
            return back()->withErrors(['avail.days_gap_limit' => 'This field is required when Days Gap Between is true.'])->withInput();
        }
        if ($validated['carry_forword']['carry_forward']) {
            if (!isset($validated['carry_forword']['carry_forward_limit'])) {
                return back()->withErrors(['carry_forword.carry_forward_limit' => 'This field is required when Carry Forward is true.'])->withInput();
            }
            if (!isset($validated['carry_forword']['max_carry_forward_limit'])) {
                return back()->withErrors(['carry_forword.max_carry_forward_limit' => 'This field is required when Carry Forward is true.'])->withInput();
            }
        }

        $leave_status = $validated['allocation']['leave_status'];
        $old_status = $leaveType->leave_status;

        if ($leave_status === 'base_on_working_days') {
            $for_every_days = $validated['allocation']['for_every_days'] ?? $leaveType->for_every_days ?? 0;
        } elseif ($old_status === 'base_on_working_days' && $leave_status === 'fixed') {
            // Clear it if user changed from working_days to fixed
            $for_every_days = 0;
        } else {
            // Otherwise keep the old value as fallback
            $for_every_days = $leaveType->for_every_days ?? 0;
        }

        dd($leaveType->toArray());
        // Update or create the policy
        $leavePolicy->update([
            'description' => $validated['policy_info']['description'] ?? null,
            'is_active' => $validated['policy_info']['is_active'] ?? false,
            'updated_by' => auth()->id(),
        ]);

        $policy_id = $request['policy_info']['id'];
        $type_id = $request['leave_type']['id'];
        // dd($request->all());


        $leaveType->update(
            [
                'name' => $validated['leave_type']['name'],
                'description' => $validated['leave_type']['description'] ?? null,
                'leave_credit' => $validated['leave_type']['leave_credit'],
                'calendar_type' => $validated['leave_type']['calendar_type'],
                'duration' => $validated['leave_type']['duration'] ?? null,
                'duration_unit' => $validated['leave_type']['duration_unit'] ?? null,
                'calculation_after' => $validated['leave_type']['calculation_after'] ?? null,
                'calculation_basis' => $validated['leave_type']['calculation_basis'],
                'leave_for' => $validated['leave_type']['leave_for'],

                'based_on_doj' => $validated['allocation']['based_on_doj'],
                'leave_status' => $validated['allocation']['leave_status'],
                'day_type_id' => $validated['allocation']['dayType_id'] ?? [],
                'leave_days' => $validated['allocation']['leave_days'],
                'for_every_days' => $for_every_days,
                'depends_on_service_length' => $validated['allocation']['depends_on_service_length'],

                'consecutive_limit_on_service_length' => $validated['avail']['consecutive_limit_on_service_length'],
                'consecutive_limit' => $validated['avail']['consecutive_limit'],
                'limit_leave_days' => $validated['avail']['consecutive_limit'] ? $validated['avail']['limit_leave_days'] : null,
                'days_gap_between' => $validated['avail']['days_gap_between'],
                'days_gap_limit' => $validated['avail']['days_gap_between'] ? $validated['avail']['days_gap_limit'] : null,
                'allow_without_approval' => $validated['avail']['allow_without_approval'],
                'allow_advance_leave' => $validated['avail']['allow_advance_leave'],
                'include_weekend' => $validated['avail']['include_weekend'],
                'include_holiday' => $validated['avail']['include_holiday'],
                'allow_preceding_weekend' => $validated['avail']['allow_preceding_weekend'],
                'allow_preceding_holiday' => $validated['avail']['allow_preceding_holiday'],
                'allow_succeeding_weekend' => $validated['avail']['allow_succeeding_weekend'],
                'allow_succeeding_holiday' => $validated['avail']['allow_succeeding_holiday'],
                'hours_aodl' => $validated['avail']['hours_aodl'] ?? 0,

                'carry_forward_service_length' => $validated['carry_forword']['carry_forward_service_length'],
                'carry_forward' => $validated['carry_forword']['carry_forward'],
                'carry_forward_limit' => $validated['carry_forword']['carry_forward_limit'] ?? null,
                'max_carry_forward_limit' => $validated['carry_forword']['max_carry_forward_limit'] ?? null,
                'status' => $validated['policy_info']['is_active'] ?? false
            ]
        );


        return redirect()->back()->with('success', 'Leave Policy updated successfully!');
    }
}
