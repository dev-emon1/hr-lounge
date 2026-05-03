<?php

namespace App\Http\Controllers\admin\houseKeepping;

use App\Http\Controllers\Controller;
use App\Models\admin\Salutation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class SalutationController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Salutation-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Salutation-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Salutation-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Salutation-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['salutations'] = Salutation::where('created_by', auth()->user()->id)
            ->orWhere('created_by', null)
            ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Salutation/Index', $data);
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
            return Inertia::render('Admin/HouseKeeping/Salutation/Create');
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Salutation $salutation)
    {
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $salutation->create($data);

        return redirect()->route('salutation.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Salutation $salutation)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Salutation $salutation, Request $request)
    {
        $data['salutation'] = $salutation;
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Salutation/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Salutation $salutation)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $salutation->update($data);

        return redirect()->route('salutation.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Salutation $salutation)
    {
        if ($salutation) {
            $salutation->deleted_by = auth()->user()->id;
            $salutation->save();
            $salutation->delete();

            return redirect()->route('salutation.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()->route('salutation.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['salutation'] = Salutation::onlyTrashed()->latest()->get();
        return Inertia::render('Admin/HouseKeeping/Salutation/Trash', $data);
    }
    public function restore($id)
    {
        $salutation = Salutation::onlyTrashed()->find($id);
        $salutation->restore();
        return redirect()->route('salutation.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $salutation = Salutation::onlyTrashed()->find($id);
        $salutation->forceDelete();
        return redirect()->route('salutation.trash')->with('success', 'Data Deleted Successfully');
    }
}
