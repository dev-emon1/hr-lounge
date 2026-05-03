<?php

namespace App\Http\Controllers\admin\houseKeepping;

use App\Http\Controllers\Controller;
use App\Models\admin\Emcategory;
use App\Models\admin\Emtype;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use PhpOffice\PhpSpreadsheet\Reader\Xls\RC4;

class EmtypeController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Employee Type-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Employee Type-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Employee Type-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Employee Type-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['emtypes'] = Emtype::where('created_by', auth()->user()->id)
            ->orWhere('created_by', null)
            ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Emtype/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json();
        } else {
            return Inertia::render('Admin/HouseKeeping/Emtype/Create');
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Emtype $emtype)
    {
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $emtype->create($data);

        return redirect()->route('emtype.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Emtype $emtype)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Emtype $emtype, Request $request)
    {
        $data['emtype'] = $emtype;
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Emtype/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Emtype $emtype)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $emtype->update($data);

        return redirect()->route('emtype.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Emtype $emtype)
    {
        if ($emtype) {
            $emtype->deleted_by = auth()->user()->id;
            $emtype->save();
            $emtype->delete();

            return redirect()->route('emtype.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()->route('emtype.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['emtypes'] = Emtype::onlyTrashed()->latest()->get();
        return Inertia::render('Admin/HouseKeeping/Emtype/Trash', $data);
    }
    public function restore($id)
    {
        $emtype = Emtype::onlyTrashed()->find($id);
        $emtype->restore();
        return redirect()->route('emtype.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $emtype = Emtype::onlyTrashed()->find($id);
        $emtype->forceDelete();
        return redirect()->route('emtype.trash')->with('success', 'Data Deleted Successfully');
    }
}
