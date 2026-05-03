<?php

namespace App\Http\Controllers\leave;

use App\Http\Controllers\Controller;
use App\Models\leave\MaternityLeave;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MaternityLeaveController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // return Inertia::render('Leave/MaternityLeave/Index');
        // return Inertia::render('Leave/MaternityLeave/Index', [
        //     'maternity_leaves' => MaternityLeave::all(),
        // ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $data['leavePolicies'] = MaternityLeave::all();
        // dd($data);
        return Inertia::render('Leave/MaternityLeave/Create', $data);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:maternity_leaves,name',
            'description' => 'string|nullable',
            'noDays' => 'required|numeric|min:1',
            'beforeEDD' => 'numeric|nullable',
            'afterEDD' => 'numeric|nullable',
            'maxBenefit' => 'required|nullable',
            'dayGap' => 'required|numeric',
            'depend_on' => 'required',   //'|in:EDD,Delivery',
            'calculation_basis' => 'required',
            'calculation_from' => 'required',
            'is_active' => 'boolean',   //'|in:EDD,Delivery',
        ]);
        // dd($request->all());
        $maternityLeave = MaternityLeave::create([
            'name' => $request->name,
            'description' => $request->description,
            'noDays' => $request->noDays,
            'beforeEDD' => $request->beforeEDD,
            'afterEDD' => $request->afterEDD,
            'maxBenefit' => $request->maxBenefit,
            'dayGap' => $request->dayGap,
            'depend_on' => $request->depend_on,
            'calculation_basis' => $request->calculation_basis,
            'calculation_from' => $request->calculation_from,
            'is_active' => $request->is_active ? 1 : 0,
        ]);
        return redirect()->back()->with('success', 'Maternity Leave created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(MaternityLeave $maternityLeave)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request,MaternityLeave $maternityLeave)
    {
        //
    }
    
    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, MaternityLeave $maternity)
    {
        // dd($request->all());
        $request->validate([
            'name' => 'required',
            'description' => 'string|nullable',
            'noDays' => 'required|numeric|min:1',
            'beforeEDD' => 'numeric|nullable',
            'afterEDD' => 'numeric|nullable',
            'maxBenefit' => 'required|nullable',
            'dayGap' => 'required|numeric',
            'depend_on' => 'required',   //'|in:EDD,Delivery',
            'calculation_basis' => 'required',
            'calculation_from' => 'required',
            'is_active' => 'boolean',
        ]);
        // dd($maternity);
        $maternity->update([
            'name' => $request->name,
            'description' => $request->description,
            'noDays' => $request->noDays,
            'beforeEDD' => $request->beforeEDD,
            'afterEDD' => $request->afterEDD,
            'maxBenefit' => $request->maxBenefit,
            'dayGap' => $request->dayGap,
            'depend_on' => $request->depend_on,
            'calculation_basis' => $request->calculation_basis,
            'calculation_from' => $request->calculation_from,
            'is_active' => $request->is_active ? 1 : 0,
        ]);
        return redirect()->back()->with('success', 'Maternity Leave updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(MaternityLeave $maternityLeave)
    {
        //
    }
}
