<?php

namespace App\Http\Controllers\attendance;

use App\Http\Controllers\Controller;
use App\Models\attendance\Calendar;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CalendarController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    // function __construct()
    // {
    //     $this->middleware(['permission:Shift Group-Read'], ['only' => ['index', 'show']]);
    //     $this->middleware(['permission:Shift Group-Create'], ['only' => ['create', 'store']]);
    //     $this->middleware(['permission:Shift Group-Edit'], ['only' => ['edit', 'update']]);
    //     $this->middleware(['permission:Shift Group-Delete'], ['only' => ['destroy']]);
    // }
    public function calendar(Request $request)
    {

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json();
        } else {
            return Inertia::render('Attendance/Attendance/Calendar',);
        }
    }
    public function saveSelectedDays(Request $request)
    {

        $validated = $request->validate([
            'selected_days' => 'required|array',
            'selected_days.*.date' => 'required|string',  // Validate date
            'selected_days.*.color' => 'required|string', // Validate color
        ]);

        foreach ($validated['selected_days'] as $entry) {
            Calendar::updateOrCreate(
                ['date' => $entry['date']],
                ['color' => $entry['color']]
            );
        }

        return response()->json(['message' => 'Days saved successfully!']);
    }


    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    // public function create()
    // {
    //     //
    // }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // $calender['created_by'] = auth()->user()->id;
    }

    /**
     * Display the specified resource.
     */
    public function show(Calendar $calendar)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Calendar $calendar)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Calendar $calendar)
    {
        // $calendar['updated_by'] = auth()->user()->id;

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Calendar $calendar,$id)
    {
        $calendar = Calendar::find($id);

        if ($calendar) {
            $calendar->deleted_by = auth()->user()->id;
            $calendar->save();
            $calendar->delete();
            
            return redirect()->route('calendar.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('calendar.index')
            ->with('error', 'Data not found');
    }
}
