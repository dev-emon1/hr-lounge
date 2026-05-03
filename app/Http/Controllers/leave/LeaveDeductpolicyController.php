<?php

namespace App\Http\Controllers\leave;

use App\Http\Controllers\Controller;
use App\Models\leave\LeaveDeductpolicy;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LeaveDeductpolicyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Leave/LeaveDeductpolicy/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(LeaveDeductpolicy $leaveDeductpolicy)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(LeaveDeductpolicy $leaveDeductpolicy)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, LeaveDeductpolicy $leaveDeductpolicy)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(LeaveDeductpolicy $leaveDeductpolicy)
    {
        //
    }
}
