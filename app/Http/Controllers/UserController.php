<?php

namespace App\Http\Controllers;

use App\Exports\UsersExport;
use App\Imports\UsersImport;
use App\Mail\WelcomeMail;
use App\Models\admin\Employee;
use App\Models\Client;
use App\Models\Package;
use App\Models\User;
use App\Notifications\NewNotification;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Arr;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    function __construct()
    {
        $this->middleware('auth');

        $this->middleware('permission:User-Read|User-Create|User-Edit|User-Delete', ['only' => ['index', 'store']]);
        $this->middleware('permission:User-Create', ['only' => ['create', 'store']]);
        $this->middleware('permission:User-Edit', ['only' => ['edit', 'update']]);
        $this->middleware('permission:User-Delete', ['only' => ['destroy']]);
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = auth()->user();
        $type = $user->type;
        $status = $user->status;
        $id = $user->id;

        if ($type === 0) {
            $users = User::select('id', 'name', 'email', 'type', 'client_id', 'status')
                ->with(['roles', 'client.package'])  // 👈 eager load client info here
                ->where('client_id', $id)
                ->orderBy('id', 'DESC')
                ->get(); 

            return Inertia::render('Users/Index', compact('users', 'user', 'status'));
        }

        if ($type === 1) {
            $users = User::select('id', 'name', 'email', 'type', 'client_id', 'status')
                ->with(['roles', 'client'])  // 👈 load client info even for type 1
                ->where('client_id', $id)
                ->orderBy('id', 'DESC')
                ->get();

            return Inertia::render('Users/Index', compact('users', 'user', 'status'));
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $user = auth()->user();
        $id = auth()->user()->id;
        $roles = Role::where('user_id', $id)->get();
        $packages = Package::all();
        return Inertia::render('Users/Create', compact('roles', 'packages', 'user'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        // Validate the request
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        // Prepare input data
        // $input = $request->all();
        $type = $request->type;
        // dd($type);
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'client_id' => auth()->user()->id,
            'type' => $request->type,
            'status' => 1,
            'created_by' => auth()->user()->id,
        ]);

        // 2. Create a related client record
        if (auth()->user()->id == 1) {
            // code...
            $durationInDays = 30;
            $purchaseDate = Carbon::now();  // Define purchaseDate
            $expireDate = Carbon::parse($purchaseDate)->addDays($durationInDays);
            Client::create([
                'user_id' => $user->id,
                'package_id' => $request->package_id ?? null,
                'business_name' => $request->business_name ?? null,
                'client_mobile' => $request->client_mobile ?? null,
                'purchase_date' => $purchaseDate,
                'expire_date' => $expireDate,
                'client_address' => $request->client_address ?? null,
            ]);

            // Create or get the 'Admin' role
            $adminRole = Role::firstOrCreate(['name' => 'Admin']);

            // Retrieve permissions from package_permission table based on package_id
            $permissions = DB::table('package_permission')->where('package_id', $request->package_id)->pluck('permission_id');

            // Assign permissions to the 'Admin' role
            $adminRole->syncPermissions($permissions);

            // Assign the 'Admin' role to the user
            $user->assignRole($adminRole);
            if (!$user->hasRole($adminRole)) {
                // Assign the 'Admin' role to the user
                $user->assignRole($adminRole);

                // Insert into model_has_roles table if not already present
                DB::table('model_has_roles')->insertOrIgnore([
                    'role_id' => $adminRole->id,
                    'model_type' => User::class,
                    'model_id' => $user->id,
                ]);
            }
        } else {
            $roleNames = Role::whereIn('id', $request->input('roles'))->pluck('name')->toArray();
            // Assign roles to the user
            $user->assignRole($roleNames);
            $employeeId = $this->generateEmployeeId();
            Employee::create([
                'user_id' => $user->id,
                'employee_id' => $employeeId,
                'client_id' => $user->client_id,
                'sub_cat_id' => $request->sub_cat_id,
                'created_by' => $request->$user->id,
            ]);
        }
        // Send welcome email
        // $urlLink = $request->root();
        // $user = [
        //     'name' => $request->name,
        //     'email' => $request->email,
        //     'password' => $request->password,
        //     'link' => $urlLink,
        // ];
        // Mail::to($request->email)->send(new WelcomeMail($user));

        // // Send notification
        // $datas = $request->email;
        // User::find(Auth::user()->id)->notify(new NewNotification($datas));
        // Redirect with success message
        if (auth()->user()->id == 1) {
            # code...
            return redirect()
            ->route('users.index')
            ->with('success', 'User created successfully');
        } else {
            return redirect()
            ->route('employee.index')
            ->with('success', 'User created successfully');
        }
    }

    protected function generateEmployeeId($prefix = '1')
    {
        // Get the last employee record
        $lastEmployee = Employee::orderBy('id', 'desc')->first();

        if ($lastEmployee) {
            // Extract the numeric part from the last employee_id and increment it
            $lastId = intval(substr($lastEmployee->employee_id, strlen($prefix)));
            $nextId = $lastId + 1;
        } else {
            // Start from 1 if no previous employee_id exists
            $nextId = 1;
        }

        // Format the nextId to ensure it has leading zeros
        $formattedId = str_pad($nextId, 5, '0', STR_PAD_LEFT);

        return $prefix . $formattedId;
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $data['user'] = User::with('client.package')->find($id);
        // dd($data['user']);
        return Inertia::render('Users/Show', $data);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $data['users'] = User::find($id);
        $data['user'] = auth()->user();
        $id = auth()->user()->id;
        $data['roles'] = Role::where('user_id', $id)->get();
        $data['userRole'] = $data['users']->roles->pluck('name', 'name')->all();
        $data['packages'] = Package::all();
        return Inertia::render('Users/Edit', $data);
    }

    /**
     * Update the specified resource in storage.
     */
    //     public function update(Request $request, string $id)
    // {
    //     $request->validate([
    //         'name' => 'required|string|max:255',
    //         'email' => 'required|email|unique:users,email,' . $id,
    //         'password' => 'nullable|string|min:8|confirmed',
    //         'roles' => 'required|array',
    //     ]);
    //     $input = $request->except(['roles', 'password_confirmation']);
    //     if ($request->filled('password')) {
    //         $input['password'] = Hash::make($request->password);
    //     }
    //     $user = User::findOrFail($id);
    //     $user->update($input);
    //     $user->syncRoles($request->roles);
    //     return redirect()->route('users.index')
    //         ->with('success', 'User updated successfully');
    // }
    public function update(Request $request, string $id)
    {
        $user = User::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $id,
            'password' => 'nullable|string|min:8|confirmed',
            'roles' => 'required|array',
        ]);

        $user['updated_by'] = auth()->user()->id;
        $input = $request->except(['roles', 'password_confirmation']);
        if ($request->filled('password')) {
            $input['password'] = Hash::make($request->password);
        } else {
            $input['password'] = $user->password;  // Retain old password if not provided
        }

        if ($request->email !== $user->email) {
            $input['email'] = $request->email;
        } else {
            $input['email'] = $user->email;  // Retain old email if not provided
        }

        $user->update($input);
        // $user->syncRoles($request->roles);
        $user->syncRoles($request->roles);
        // dd($user);/

        return redirect()
            ->route('users.index')
            ->with('success', 'User updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $user = User::find($id);

        if ($user) {
            $user->deleted_by = auth()->user()->id;
            $user->save();
            $user->delete();

            return redirect()
                ->route('users.index')
                ->with('success', 'User trashed successfully');
        }

        return redirect()
            ->route('users.index')
            ->with('error', 'User not found');
    }

    public function usertrash()
    {
        $data['user'] = auth()->user();
        $data['users'] = User::onlyTrashed()->latest()->get();
        return Inertia::render('Users/Trash', $data);
    }

    public function restore($id)
    {
        $user = User::onlyTrashed()->find($id);
        $user->restore();
        return redirect()->route('users.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $user = User::onlyTrashed()->find($id);
        $user->forceDelete();

        // $dataDelete = "User Deleted.";
        // User::find(Auth::user()->id)->notify(new NewNotification($dataDelete));

        return redirect()->route('users.trash')->with('success', 'Data Deleted Successfully');
    }

    // Active or Deactive User

    public function changeStatus(Request $request, $id)
    {
        // Find the main user by ID
        $user = User::find($id);

        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        // Update the main user's status
        $user->status = $request->input('status');
        $user->save();

        // Update the status of all users associated with this user (e.g., clients or child clients)
        User::where('client_id', $user->id)
            ->update(['status' => $user->status]);

        // Update the status of employees associated with this user
        // Employee::where('user_id', $user->id)
        //     ->update(['status' => $user->status]);

        return response()->json(['success' => 'Status updated successfully']);
    }

    // notification

    public function markAsRead()
    {
        Auth::user()->unreadNotifications->markAsRead();
        return redirect()->back();
    }

    public function demo()
    {
        $data['user'] = auth()->user();
        $data['users'] = User::get();
        return Inertia::render('Admin/Demo', $data);
    }

    public function export()
    {
        return Excel::download(new UsersExport, 'users.xlsx');
    }

    public function import()
    {
        Excel::import(new UsersImport, request()->file('file'));

        return back();
    }
}
