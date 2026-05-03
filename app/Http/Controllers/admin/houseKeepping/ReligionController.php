<?php

namespace App\Http\Controllers\admin\houseKeepping;

use App\Http\Controllers\Controller;
use App\Models\admin\Relation;
use App\Models\admin\Religion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ReligionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $data['religions'] = Religion::where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Religion/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/HouseKeeping/Relation/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Relation $relation)
    {
        // $data = $request->all();

        // $data['status'] = $request->status ?? 1;
        // $data['created_by'] = auth()->user()->id;
        // // dd($data);
        // $relation->create($data);

        // return redirect()->route('relation.index')
        //     ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Religion $religion)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Religion $religion)
    {
        // $data['user'] = auth()->user();
        // $data['salutation'] = $religion;
        // return Inertia::render('Admin/HouseKeeping/Salutation/Edit', $data);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Religion $religion)
    {
        // $data = $request->all();
        // $data['updated_by'] = auth()->user()->id;
        // $data['status'] = $request->status ?? 1;

        // // dd($data);
        // $religion->update($data);

        // return redirect()->route('religion.index')
        //     ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Religion $religion)
    {
        //
    }
}
