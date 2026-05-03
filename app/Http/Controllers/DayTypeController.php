<?php

namespace App\Http\Controllers;

use App\Models\daytype\DayType;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DayTypeController extends Controller
{

    // function __construct()
    // {
    //     $this->middleware(['permission:Day Type-Read'], ['only' => ['index', 'show']]);
    //     $this->middleware(['permission:Day Type-Create'], ['only' => ['create', 'store']]);
    //     $this->middleware(['permission:Day Type-Edit'], ['only' => ['edit', 'update']]);
    //     $this->middleware(['permission:Day Type-Delete'], ['only' => ['destroy']]);
    // }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $daytype = DayType::get();
        // dd($daytype);
        return Inertia::render('Leave/DayType/Index', [
            'dayTypes' => $daytype
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
        return Inertia::render('Leave/DayType/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // Validate request data
        $request->validate([
            'shortName' => 'required|string|unique:day_types,short_name',
            'fullName' => 'nullable|string|max:255',
            'satus' => 'boolean',
        ]);

        // Create a new DayType instance and save it to the database
        $dayType = DayType::create([
            'short_name' => $request->shortName,
            'full_name' => $request->fullName,
            'satus' => $request->satus,
            'created_by' => Auth::id(),
        ]);

        return redirect()->route('dayTypes.index')->with('success', 'Day Type created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(DayType $dayType)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(DayType $dayType)
    {
        // $dayTypes =DayType::find($dayType->id);
        // dd($dayTypes);
        return Inertia::render('Leave/DayType/Edit', [
            'dayType' => $dayType
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, DayType $dayType)
    {
        $request->validate([
            'short_name' => 'required|string',
            'full_name' => 'nullable|string|max:255',
            'status' => 'boolean',
        ]);
        // dd($request->all());

        // Update the DayType instance with the new data
        $dayType->update([
            'short_name' => $request->short_name,
            'full_name' => $request->full_name,
            'status' => $request->status,
        ]);
        return redirect()->route('dayTypes.index')->with('success', 'Day Type updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(DayType $dayType)
    {
        //
    }

    public function changeStatus(Request $request, $id)
    {
        // Find the main user by ID
        $dayType = DayType::find($id);

        if (!$dayType) {
            return response()->json(['error' => 'dayType not found'], 404);
        }

        // Update the main dayType's status
        $dayType->status = $request->input('status');
        $dayType->save();

        // Update the status of all dayTypes associated with this dayType (e.g., clients or child clients)
        // dayType::where('client_id', $dayType->id)
        //     ->update(['status' => $dayType->status]);

        // Update the status of employees associated with this user
        // Employee::where('user_id', $user->id)
        //     ->update(['status' => $user->status]);

        return response()->json(['success' => 'Status updated successfully']);
    }



    // // notification

    // public function markAsRead()
    // {
    //     Auth::user()->unreadNotifications->markAsRead();
    //     return redirect()->back();
    // }
}
