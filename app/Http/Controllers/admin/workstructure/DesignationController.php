<?php

namespace App\Http\Controllers\admin\workstructure;

use App\Http\Controllers\Controller;
use App\Models\admin\Ctitle;
use App\Models\admin\Designation;
use App\Models\admin\Salarygrade;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DesignationController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Designation-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Designation-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Designation-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Designation-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['designations'] = Designation::with('salarygrade', 'ctitle', 'pdesignation')->where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();

        if ($request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/WorkStructure/Designation/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $data['designations'] = Designation::get();
        $data['salarygrades'] = Salarygrade::get();
        $data['ctitles'] = Ctitle::get();
        return Inertia::render('Admin/WorkStructure/Designation/Create', $data);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Designation $designation)
    {
        $data = $request->all();

        $data['status'] = $request->status ?? 1;
        $data['created_by'] = auth()->user()->id;
        // dd($data);
        $designation->create($data);

        return redirect()->route('designation.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Designation $designation)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Designation $designation)
    {
        $data['designation'] = $designation;
        $data['designations'] = Designation::get();
        $data['salarygrades'] = Salarygrade::get();
        $data['ctitles'] = Ctitle::get();
        return Inertia::render('Admin/WorkStructure/Designation/Edit', $data);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Designation $designation)
    {
        // dd($designation);

        $data = $request->all();

        $data['status'] = $request->status ?? 1;
        $data['updated_by'] = auth()->user()->id;
        // dd($data);
        $designation->update($data);

        return redirect()->route('designation.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Designation $designation)
    {
        if ($designation) {
            $designation->deleted_by = auth()->user()->id;
            $designation->save();
            $designation->delete();
            
            return redirect()->route('designation.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('designation.index')
            ->with('error', 'Data not found');
   
    }

    public function trash()
    {
        $data['designations'] = Designation::onlyTrashed()->latest()->get();
        return Inertia::render('Admin/WorkStructure/Designation/Trash', $data);
    }
    public function restore($id)
    {
        $designation = Designation::onlyTrashed()->find($id);
        $designation->restore();
        return redirect()->route('designation.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $designation = Designation::onlyTrashed()->find($id);
        $designation->forceDelete();
        return redirect()->route('designation.trash')->with('success', 'Data Deleted Successfully');
    }
}
