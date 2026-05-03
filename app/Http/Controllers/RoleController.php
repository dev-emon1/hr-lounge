<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{

    function __construct()
    {
        $this->middleware('permission:Role-Read|Role-Create|Role-Edit|Role-Delete', ['only' => ['index', 'store']]);
        $this->middleware('permission:Role-Create', ['only' => ['create', 'store']]);
        $this->middleware('permission:Role-Edit', ['only' => ['edit', 'update']]);
        $this->middleware('permission:Role-Delete', ['only' => ['destroy']]);
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $id = auth()->user()->id;
        $data['roles'] = Role::where('user_id', $id)->get();
        return Inertia::render('Roles/Index', $data);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $userId = auth()->id();
        $user = User::findOrFail($userId);
        $permissions = $user->getAllPermissions();
        // extract distinct actions from permission names (e.g., "Read", "Create", etc.)
        $keywords = Permission::selectRaw("LOWER(SUBSTRING_INDEX(name, ' ', -1)) as action")
            ->distinct()
            ->pluck('action');
            // dd($permissions);
        return Inertia::render('Roles/Create', [
            'permissions' => $permissions,
            'keywords'    => $keywords,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        $request->validate([
            'name' => 'required|string|max:255',
            'permissions' => 'array',
            'permissions.*' => 'string|exists:permissions,name',
            'client_id' => 'required|integer',
        ]);
        $role = Role::create([
            'name' => $request->name,
            'user_id' => $request->client_id,
            'created_by' => auth()->user()->id
        ]);
        $permissions = Permission::whereIn('name', $request->permissions)->get();
        $role->permissions()->sync($permissions);

        return redirect()->route('roles.index')->with('success', 'Created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $user = auth()->user();
        $role = Role::findOrFail($id);
        $permissions = Permission::join("role_has_permissions", "role_has_permissions.permission_id", "=", "permissions.id")
            ->where("role_has_permissions.role_id", $id)
            ->get();
        return Inertia::render('Roles/Show', compact('role', 'permissions', 'user'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $userId = auth()->id();
        // ✅ Fix: just find role and load permissions
        $role = Role::with('permissions')->findOrFail($id);

        $user = User::findOrFail($userId);
        $permissions = $user->getAllPermissions();

        $keywords = Permission::selectRaw("LOWER(SUBSTRING_INDEX(name, ' ', -1)) as action")
            ->distinct()
            ->pluck('action');

        return Inertia::render('Roles/Edit', [
            'role'        => $role,           // you missed passing 'role' in your return
            'permissions' => $permissions,
            'keywords'    => $keywords,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        // dd($request->all());
        $role = Role::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'permissions' => 'array',
            'permissions.*' => 'string|exists:permissions,name',
            'client_id' => 'required|integer',
        ]);

        $role->update([
            'name' => $request->name,
            'user_id' => $request->client_id,
            'updated_by' =>  auth()->user()->id

        ]);
        $permissions = Permission::whereIn('name', $request->permissions)->get();
        $role->permissions()->sync($permissions);


        return redirect()->route('roles.index')->with('success', 'Data updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $role = Role::find($id);

        if ($role) {
            $role->deleted_by = auth()->user()->id;
            $role->save();
            $role->delete();

            return redirect()->route('roles.index')
                ->with('success', 'Data trashed successfully');
        }
        return redirect()->route('roles.index')
            ->with('error', 'Data Trashted successfully');

        // return redirect()->route('roles.index')
        //     ->with('success', 'Data Trashted successfully');
    }
    public function trash()
    {
        $data['role'] = Role::onlyTrashed()->latest()->get();
        return Inertia::render('Roles/Trash', $data);
    }
    public function restore($id)
    {
        $role = Role::onlyTrashed()->find($id);
        $role->restore();
        return redirect()->route('roles.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $role = Role::onlyTrashed()->find($id);
        $role->forceDelete();
        return redirect()->route('roles.trash')->with('success', 'Data Deleted Successfully');
    }
}
