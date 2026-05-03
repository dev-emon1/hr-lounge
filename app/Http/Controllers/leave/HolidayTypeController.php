<?php

namespace App\Http\Controllers\leave;

use App\Http\Controllers\Controller;
use App\Models\leave\DayType;
use App\Models\leave\HolidayType;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class HolidayTypeController extends Controller
{

    // function __construct()
    // {
    //     $this->middleware(['permission:dayType-Read'], ['only' => ['index', 'show']]);
    //     $this->middleware(['permission:dayType-Create'], ['only' => ['create', 'store']]);
    //     $this->middleware(['permission:dayType-Edit'], ['only' => ['edit', 'update']]);
    //     $this->middleware(['permission:dayType-Delete'], ['only' => ['destroy']]);
    // }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $data['holidayTypes'] = HolidayType::all();
        return Inertia::render('Leave/HolidayType/Index', $data);
        // return "Day Type Definition";

    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {

        return Inertia::render('Leave/HolidayType/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        // Validate request data
        $request->validate([
            'name' => 'required|string|unique:holiday_types,name',
            'description' => 'nullable|string|max:255',
            'type' => 'required',
            'display_color' => 'required',
            'leave_amount' => 'nullable|integer',
            'exclude_in_leave' => 'boolean',
            'repeat_when_export' => 'boolean',
        ]);
        // $dayType = DayType::create($request->all());
        // dd($request->type);
        $holidayType = HolidayType::create([
            'name' => $request->name,
            'description' => $request->description,
            'type' => $request->type,
            // 'leave_amount' => $request->leave_amount,
            'display_color' => $request->display_color,
            'exclude_in_leave' => $request->exclude_in_leave,
            'repeat_when_export' => $request->repeat_when_export,
            'created_by' => Auth::id(),
        ]);
        return redirect()->route('holidayType.index')->with('success', 'Day Type Created Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(HolidayType $holidayType)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(HolidayType $holidayType)
    {
        $holidayType = HolidayType::find($holidayType->id);
        // dd($holidayType);
        return Inertia::render('Leave/HolidayType/Edit', [
            'holidaytype' => $holidayType
        ]);
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, HolidayType $holidayType)
    {
        // dd($request->all());
        // Validate request data
        $request->validate([
            'name' => 'required|string',
            'description' => 'nullable|string|max:255',
            'type' => 'required',
            'display_color' => 'required',
            'leave_amount' => 'nullable|integer',
            'exclude_in_leave' => 'boolean',
            'repeat_when_export' => 'boolean',
        ]);

        $holidayType->update([
            'name' => $request->name,
            'description' => $request->description,
            'type' => $request->type,
            'leave_amount' => $request->leave_amount,
            'display_color' => $request->display_color,
            'exclude_in_leave' => $request->exclude_in_leave,
           'repeat_when_export' => $request->repeat_when_export,
           'updated_by' => Auth::id(),
        ]);

        return redirect()->route('holidayType.index')->with('success', 'Day Type Updated Successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(HolidayType $holidayType)
    {
        //
    }
}
