<?php

namespace App\Http\Controllers\leave;

use App\Http\Controllers\Controller;
use App\Models\leave\CalendarGroup;
use App\Models\leave\DayType;
use App\Models\leave\HolidayType;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CalendarGroupController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        // $calen = CalendarGroup::all();
        // dd($calen);
        return Inertia::render('Leave/CalendarGroup/Index', [
            'calendarGroups' => CalendarGroup::all()
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // $dayType = HolidayType::get();
        // dd($dayType);
        return Inertia::render('Leave/CalendarGroup/Create', [
            'dayTypes' => HolidayType::get(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    // public function store(Request $request)
    // {
    //     // dd($request->all());
    //     $request->validate([
    //         'name' => 'required|string|max:255',
    //         'description' => 'required|string|max:255',
    //         'weekend_days' => 'required',
    //         'company_calendar' => 'boolean',
    //         'status' => 'boolean',
    //     ]);
    //     CalendarGroup::create([
    //         'name' => $request->name,
    //         'description' => $request->description,
    //         'weekend_days' => $request->weekend_days,
    //         'company_calendar' => $request->company_calendar,
    //         'status' => $request->status,
    //         'created_by' => Auth::id(),
    //     ]);

    //     return redirect()->route('calendarGroups.index')->with('success', 'Calendar Group Created Successfully');
    // }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:255',
            'weekend_days' => 'required|array', // Ensure weekend_days is an array
            'day_types' => 'required|array', // Ensure day_types is an array
            'company_calendar' => 'boolean',
            'status' => 'boolean',
        ]);

        // $calendarGroups = CalendarGroup::all()->map(function ($group) {
        //     $group->weekend_days = json_decode($group->weekend_days, true)['weekend_days'] ?? [];
        //     return $group;
        // });

        // Process weekend_days to match the required structure
        $weekendDays = [];
        foreach ($validated['weekend_days'] as $day) {
            if (!empty($validated['day_types'][$day])) { // Ensure type exists
                $weekendDays['weekend_days'][$day] = [
                    'day_type_id' => (int) $validated['day_types'][$day], // Convert to integer
                ];
            }
        }

        // Store data
        CalendarGroup::create([
            'name' => $validated['name'],
            'description' => $validated['description'],
            'weekend_days' => json_encode($weekendDays), // Store as JSON
            'company_calendar' => $request->boolean('company_calendar'),
            'status' => $request->boolean('status'),
            'created_by' => auth()->id(),
        ]);

        return redirect()->route('calendarGroups.index')->with('success', 'Calendar Group Created Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(CalendarGroup $calendarGroup)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(CalendarGroup $calendarGroup)
    {
        $calendargroup = CalendarGroup::with('dayTypes')->find($calendarGroup->id);
        // dd($calendarGroup);
        $day_types = HolidayType::all();
    
        if (!$calendargroup) {
            abort(404, "Calendar Group not found");
        }
    
        return Inertia::render('Leave/CalendarGroup/Edit', [
            'calendargroup' => $calendargroup,
            'day_types' => $day_types
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, CalendarGroup $calendarGroup)
    {
        dd($request->all());
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string|max:255',
            'weekend_days' => 'required',
            'company_calendar' => 'boolean',
            'status' => 'boolean',
        ]);
        $calendarGroup::update([
            'name' => $request->name,
            'description' => $request->description,
            'weekend_days' => $request->weekend_days,
            'company_calendar' => $request->company_calendar,
            'status' => $request->status,
            'updated_by' => Auth::id(),
        ]);

        return redirect()->route('calendarGroups.index')->with('success', 'Calendar Group Created Successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(CalendarGroup $calendarGroup)
    {
        //
    }
}
