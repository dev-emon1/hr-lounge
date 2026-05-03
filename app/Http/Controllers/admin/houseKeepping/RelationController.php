<?php

namespace App\Http\Controllers\admin\houseKeepping;

use App\Http\Controllers\Controller;
use App\Models\admin\Relation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class RelationController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Relationships-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Relationships-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Relationships-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Relationships-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['relations'] = Relation::where('created_by', auth()->user()->id)
            ->orWhere('created_by', null)
            ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Relation/Index', $data);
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
            return Inertia::render('Admin/HouseKeeping/Relation/Create');
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Relation $relation)
    {
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $relation->create($data);

        return redirect()->route('relation.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Relation $relation)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Relation $relation, Request $request)
    {
        $data['relation'] = $relation;
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Relation/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Relation $relation)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $relation->update($data);

        return redirect()->route('relation.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Relation $relation)
    {

        if ($relation) {
            $relation->deleted_by = auth()->user()->id;
            $relation->save();
            $relation->delete();

            return redirect()->route('relation.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()->route('relation.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['relations'] = Relation::onlyTrashed()->latest()->get();
        return Inertia::render('Admin/HouseKeeping/Relation/Trash', $data);
    }
    public function restore($id)
    {
        $relation = Relation::onlyTrashed()->find($id);
        $relation->restore();
        return redirect()->route('relation.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $relation = Relation::onlyTrashed()->find($id);
        $relation->forceDelete();
        return redirect()->route('relation.trash')->with('success', 'Data Deleted Successfully');
    }
}
