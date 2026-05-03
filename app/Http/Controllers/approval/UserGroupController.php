<?php

namespace App\Http\Controllers\approval;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreUserGroupRequest;
use App\Models\admin\Designation;
use App\Models\admin\Employee;
use App\Models\approval\UserGroup;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class UserGroupController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $userGroups = UserGroup::with('users')
            ->latest()
            ->get();

        $data = [
            'userGroups' => $userGroups,
        ];
        // dd($userGroups);
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Approval/UserGroups/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $designations = Designation::pluck('name', 'id')->toArray();

        // Step 1: Get all user_ids already assigned to a group
        $assignedUserIds = DB::table('group_user')
            ->pluck('user_id')
            ->unique()
            ->toArray();

        // Step 2: Load employees excluding those whose user_id is already assigned
        $employees = Employee::with('user')
            ->whereNotIn('user_id', $assignedUserIds)
            ->get()
            ->map(function ($emp) use ($designations) {
                $details = json_decode($emp->employee_details, true) ?: [];
                $designation_id = isset($details['designation_id']) ? (int) $details['designation_id'] : null;

                return [
                    'id' => $emp->id,
                    'employee_id' => $emp->employee_id,
                    'name' => $emp->first_name && $emp->last_name
                        ? $emp->first_name . ' ' . $emp->last_name
                        : ($emp->user->name ?? 'N/A'),
                    'user_id' => $emp->user_id,
                    'designation_name' => $designation_id && isset($designations[$designation_id])
                        ? $designations[$designation_id]
                        : 'N/A',
                ];
            });

        $data = [
            'employees' => $employees,
        ];

        return $request->is('api/*') || $request->wantsJson()
            ? response()->json($data)
            : Inertia::render('Approval/UserGroups/Create', $data);
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreUserGroupRequest $request)
    {
        // dd($request->all());
        DB::beginTransaction();

        try {
            // Create the group
            $group = UserGroup::create([
                'group_name' => $request->group_name,
                'created_by' => Auth::id(),
            ]);

            // Attach users with pivot data
            $pivotData = collect($request->users)->mapWithKeys(function ($userId) {
                return [$userId => [
                    'status'     => 1,
                    'created_by' => Auth::id(),
                ]];
            });

            $group->users()->attach($pivotData);

            DB::commit();

            return redirect()->route('user_groups.index')
                ->with('success', 'User group created successfully.');
        } catch (\Throwable $e) {
            DB::rollBack();
            return back()->withErrors([
                'error' => 'Something went wrong. ' . $e->getMessage()
            ]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(UserGroup $userGroup)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, UserGroup $userGroup)
    {
        // Load group users
        $userGroup->load('users');

        // Load all designations (to prevent N+1 queries)
        $designations = Designation::pluck('name', 'id')->toArray();

        // Load all employees with user relation
        $employees = Employee::with('user')->get()->map(function ($emp) use ($designations) {
            $details = json_decode($emp->employee_details, true) ?? [];
            $designationId = $details['designation_id'] ?? null;
            $designationName = $designationId && isset($designations[$designationId])
                ? $designations[$designationId]
                : 'N/A';

            return [
                'id' => $emp->id,
                'employee_id' => $emp->employee_id,
                'name' => $emp->first_name && $emp->last_name
                    ? "{$emp->first_name} {$emp->last_name}"
                    : optional($emp->user)->name ?? 'N/A',
                'user_id' => $emp->user_id,
                'designation_name' => $designationName,
            ];
        });

        // Map selected users from the group
        $selectedUsers = $userGroup->users->map(function ($user) use ($employees) {
            return $employees->firstWhere('user_id', $user->id);
        })->filter(); // Remove nulls if any user no longer exists in employees

        $data = [
            'group' => [
                'id' => $userGroup->id,
                'group_name' => $userGroup->group_name,
                'users' => $selectedUsers->values(), // return array not collection
            ],
            'employees' => $employees,
        ];
        // dd($data);
        if ($request->is('api/*') || $request->wantsJson()) {
            response()->json($data);
        } else {
            return Inertia::render('Approval/UserGroups/Edit', $data);
        }
    }




    /**
     * Update the specified resource in storage.
     */
    public function update(StoreUserGroupRequest $request, UserGroup $userGroup)
    {
        DB::beginTransaction();

        try {
            $userGroup->update([
                'group_name' => $request->group_name,
                'updated_by' => auth()->id(),
            ]);

            // Sync users in pivot table
            $userGroup->users()->sync($request->users);

            DB::commit();

            return redirect()->route('user_groups.index')
                ->with(['success' => 'User group updated successfully!', 'type' => 'success']);
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(UserGroup $userGroup)
    {
        //
    }
}
