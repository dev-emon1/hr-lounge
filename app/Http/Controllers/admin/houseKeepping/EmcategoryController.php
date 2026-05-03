<?php

namespace App\Http\Controllers\admin\houseKeepping;

use App\Http\Controllers\Controller;
use App\Models\admin\Emcategory;
use App\Models\admin\Emtype;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class EmcategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */

     function __construct()
    {
        $this->middleware(['permission:Employee Category-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Employee Category-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Employee Category-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Employee Category-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['emcategories'] = Emcategory::with('emtype')->where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Emcategory/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $data['emtypes'] = Emtype::where('created_by', auth()->user()->id)->get();
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
        return Inertia::render('Admin/HouseKeeping/Emcategory/Create', $data);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request,Emcategory $emcategory)
    {
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $emcategory->create($data);

        return redirect()->route('emcategory.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Emcategory $emcategory)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Emcategory $emcategory, Request $request)
    {
        $data['emcategory'] = $emcategory;
        $data['emtypes'] = Emtype::where('created_by', auth()->user()->id)->get();
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
        return Inertia::render('Admin/HouseKeeping/Emcategory/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Emcategory $emcategory)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $emcategory->update($data);

        return redirect()->route('emcategory.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Emcategory $emcategory)
    {
        if ($emcategory) {
            $emcategory->deleted_by = auth()->user()->id;
            $emcategory->save();
            $emcategory->delete();
            
            return redirect()->route('emcategory.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('emcategory.index')
            ->with('error', 'Data not found');
    
    }

    public function trash()
    {
        $data['emcategories'] = Emcategory::with('emtype')->onlyTrashed()->latest()->get();
        return Inertia::render('Admin/HouseKeeping/Emcategory/Trash', $data);
    }
    public function restore($id)
    {
        $emcategory = Emcategory::onlyTrashed()->find($id);
        $emcategory->restore();
        return redirect()->route('emcategory.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $emcategory = Emcategory::onlyTrashed()->find($id);
        $emcategory->forceDelete();
        return redirect()->route('emcategory.trash')->with('success', 'Data Deleted Successfully');
    }
}
