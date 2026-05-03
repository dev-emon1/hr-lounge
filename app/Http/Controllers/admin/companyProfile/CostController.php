<?php

namespace App\Http\Controllers\admin\companyProfile;

use App\Http\Controllers\Controller;
use App\Models\admin\Cost;
use App\Http\Requests\StoreCostRequest;
use App\Http\Requests\UpdateCostRequest;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Http\Request;

class CostController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Cost Center-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Cost Center-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Cost Center-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Cost Center-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['costs'] = Cost::where('created_by', auth()->user()->id)
            ->orWhere('created_by', null)
            ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/Cost/Index', $data);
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
            return Inertia::render('Admin/ComProfile/Cost/Create');
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCostRequest $request, Cost $cost)
    {
        // child_cat_id, cost_name, cost_description

        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;
        $cost->create($data);

        return redirect()->route('cost.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Cost $cost)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, Cost $cost)
    {
        $data['cost'] = $cost;

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/Cost/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCostRequest $request, Cost $cost)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;
        $cost->update($data);

        return redirect()->route('cost.index')
            ->withInput()->with('success', 'Updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Cost $cost)
    {
        if ($cost) {
            $cost->deleted_by = auth()->user()->id;
            $cost->save();
            $cost->delete();

            return redirect()->route('cost.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()->route('cost.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['cost'] = Cost::onlyTrashed()->latest()->get();
        return Inertia::render('Admin/ComProfile/Cost/Trash', $data);
    }

    public function restore($id)
    {
        $cost = Cost::onlyTrashed()->find($id);
        $cost->restore();
        return redirect()->route('cost.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $cost = Cost::onlyTrashed()->find($id);
        $cost->forceDelete();
        return redirect()->route('cost.trash')->with('success', 'Data Deleted Successfully');
    }
}
