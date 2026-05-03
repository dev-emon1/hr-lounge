<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class PermissionController extends Controller
{
    function __construct()
    {
         $this->middleware('permission:Permission-Read|Permission-Create|Permission-Edit|Permission-Delete', ['only' => ['index','store']]);
         $this->middleware('permission:Permission-Create', ['only' => ['create','store']]);
         $this->middleware('permission:Permission-Edit', ['only' => ['edit','update']]);
         $this->middleware('permission:Permission-Delete', ['only' => ['destroy']]);
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $userId = auth()->id();
        $user = User::findOrFail($userId);
        $data['permissions'] = $user->getAllPermissions();
        // $data['permissions'] = Permission::get();
        return Inertia::render('Permissions/Index', $data);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $data['roles'] = Role::get();
        return Inertia::render('Permissions/Create',$data);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        request()->validate([
            'name' => 'required|min:3',
        ]);

        $data = [];
        $data['name'] = $request->name;
        // $data['guard_name'] = $request->guard_name;
        $data['created_at'] = $request->created_at;
        $data['updated_at'] = $request->updated_at;
        $data['created_by'] = auth()->user()->id;
        Permission::create($data);

        return redirect()->route('permissions.index')->with('success', 'Created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $data['permission'] = Permission::find($id);
        return Inertia::render('Permissions/Edit',$data);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
        ]);
      
        $permission = Permission::findOrFail($id);
        $permission->update($request->all());
        // $user['updated_by'] = auth()->user()->id;
        $permission['updated_by'] = auth()->user()->id;

        return redirect()->route('permissions.index')->with('success', 'Data updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Permission $permission,$id)
    {
        // $permission->delete();
        // return redirect()->route('permissions.index')
        //     ->with('success', ' Trashted successfully');
        $permission = Permission::find($id);
        if ($permission) {
            $permission->deleted_by = auth()->user()->id;
            $permission->save();
            $permission->delete();
            
            return redirect()->route('permissions.index')
                ->with('success', 'Data trashed successfully');
        }    

        return redirect()->route('permissions.index')
            ->with('error', 'Data not found');
    }
    public function pertrash()
    {
        $data['permissions'] = Permission::onlyTrashed()->get();
        return Inertia::render('Permissions/Trash', $data);
    }

    public function restore($id)
    {
        $permission = Permission::onlyTrashed()->find($id);
        $permission->restore();
        return redirect()->route('permissions.index')->with('success', 'Data Restored Successfully');
        // $permission = Permission::onlyTrashed()->findOrFail($id);
        // $permission->restore();
        // return redirect()->route('permissions.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $permission = Permission::onlyTrashed()->find($id);
        $permission->forceDelete();
        return redirect()->route('permissions.trash')->with('success', 'Data Deleted Successfully');
    }
}
