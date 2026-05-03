<?php

namespace App\Http\Controllers;

use App\Models\Package;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class PackageController extends Controller
{
    function __construct()
    {
        $this->middleware(['permission:Package-Read|Package-Create|Package-Edit|Package-Delete'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Package-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Package-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Package-Delete'], ['only' => ['destroy']]);
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $data['packages'] = Package::get();
        return Inertia::render('Packages/Index', $data);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $permissions = Permission::get();

        // extract distinct actions from permission names (e.g., "Read", "Create", etc.)
        $keywords = Permission::selectRaw("LOWER(SUBSTRING_INDEX(name, ' ', -1)) as action")
            ->distinct()
            ->pluck('action');

        return Inertia::render('Packages/Create', [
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
        $validated = $request->validate([
            'package_name' => 'required|min:3',
            'package_price' => 'required|min:1',  // Changed from 5 to 1 for prices like '10'
            'package_details' => 'nullable|string',
            'permissions.*' => 'string|exists:permissions,name',  // Validate permission names
        ]);

        $data = [
            'package_name' => $validated['package_name'],
            'package_price' => $validated['package_price'],
            'package_details' => $validated['package_details'] ?? null,
            'created_by' => auth()->id(),
        ];

        // Create package
        $package = Package::create($data);

        // Attach permissions if any
        if (!empty($validated['permissions'])) {
            $permissionIds = \Spatie\Permission\Models\Permission::whereIn('name', $validated['permissions'])->pluck('id');
            $package->permissions()->sync($permissionIds);  // Assumes you have a pivot table
        }

        return redirect()
            ->route('package.index')
            ->with('success', 'Package created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Package $package)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Package $package)
    {
        $data['package'] = $package;
        $data['permissions'] = Permission::get();
        $data['selectedPermissions'] = $package->permissions->pluck('name');
        return Inertia::render('Packages/Edit', $data);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Package $package)
    {
        // dd($request->all());
        $validated = $request->validate([
            'package_name' => 'required|min:3',
            'package_price' => 'required|min:1',
            'permissions' => 'array|nullable',
            'permissions.*' => 'string|exists:permissions,name',  // Validate permission names
        ]);
        $data = [
            'package_name' => $request->package_name,
            'package_price' => $request->package_price,
            'package_details' => $request->package_details,
            'updated_by' => auth()->id()
        ];

        $package->update($data);

        // Sync permissions
        if (!empty($validated['permissions'])) {
            $permissionIds = \Spatie\Permission\Models\Permission::whereIn('name', $validated['permissions'])->pluck('id');
            $package->permissions()->sync($permissionIds);
        } else {
            $package->permissions()->detach();  // Clear all if none selected
        }

        // Update permissions for 'Admin' role
        $adminRole = Role::findByName('Admin');
        if ($adminRole) {
            $adminRole->syncPermissions($permissionIds);
        }

        return redirect()
            ->route('package.index')
            ->withInput()
            ->with('success', 'Data updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Package $package, $id)
    {
        $package = Package::find($id);

        if ($package) {
            $package->deleted_by = auth()->user()->id;
            $package->save();
            $package->delete();

            return redirect()
                ->route('package.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()
            ->route('package.index')
            ->with('error', 'Data not found');
    }

    public function pkgtrash()
    {
        $data['packages'] = Package::latest()->onlyTrashed()->get();
        return Inertia::render('Packages/Trash', $data);
    }

    public function restore($id)
    {
        $package = Package::onlyTrashed()->find($id);
        $package->restore();
        return redirect()->route('package.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $package = Package::onlyTrashed()->find($id);
        $package->forceDelete();
        return redirect()->route('package.trash')->with('success', 'Data Deleted Successfully');
    }
}
