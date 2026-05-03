<?php

namespace App\Http\Controllers\admin\houseKeepping;

use App\Http\Controllers\Controller;
use App\Models\admin\NonCash;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class NonCashController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Non Cash Benefit-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Non Cash Benefit-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Non Cash Benefit-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Non Cash Benefit-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['noncashes'] = NonCash::where('created_by', auth()->user()->id)->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/NonCash/Index', $data);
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
            return Inertia::render('Admin/HouseKeeping/NonCash/Create');
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, NonCash $nonCash)
    {
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $nonCash->create($data);

        return redirect()->route('nonCash.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(NonCash $nonCash)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(NonCash $nonCash, Request $request)
    {
        $data['noncash'] = $nonCash;
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/NonCash/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, NonCash $nonCash)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $nonCash->update($data);

        return redirect()->route('nonCash.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(NonCash $nonCash)
    {
        if ($nonCash) {
            $nonCash->deleted_by = auth()->user()->id;
            $nonCash->save();
            $nonCash->delete();

            return redirect()->route('nonCash.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()->route('nonCash.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['nonCashs'] = NonCash::onlyTrashed()->latest()->get();
        return Inertia::render('Admin/HouseKeeping/NonCash/Trash', $data);
    }
    public function restore($id)
    {
        $nonCash = NonCash::onlyTrashed()->find($id);
        $nonCash->restore();
        return redirect()->route('nonCash.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $nonCash = NonCash::onlyTrashed()->find($id);
        $nonCash->forceDelete();
        return redirect()->route('nonCash.trash')->with('success', 'Data Deleted Successfully');
    }
}
