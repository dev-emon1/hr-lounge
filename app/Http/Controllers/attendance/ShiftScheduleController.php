<?php

namespace App\Http\Controllers\attendance;

use App\Http\Controllers\Controller;
use App\Models\attendance\Shift;
use App\Models\attendance\Shift_group;
use App\Models\attendance\ShiftSchedule;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ShiftScheduleController extends Controller
{

    function __construct()
    { 
        $this->middleware(['permission:Shift Schedule-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Shift Schedule-Create'], ['only' => ['ShiftSchedule', 'saveSchedule']]);
    }
    public function index()
    {
        return "Successfully Submited Shift Shedule";
    }
    public function ShiftSchedule()
    {

        $data['ShiftGroups'] = Shift_group::all();
        $data['shift'] = Shift::get();
        // dd($data);
        return Inertia::render('Attendance/ShiftRoster/ShiftSchedule', $data);
    }

    public function saveSchedule(Request $request)
    {
        // dd($request->all());
        foreach ($request->shift_id as $shift) {
            // Extract only the dates from the off_days, ignoring the colors
            $offDays = array_keys($request->off_days[$shift] ?? []);

            // Debugging output
            // dd($offDays);

            ShiftSchedule::create([
                'shiftGroup_id' => $request->shiftGroup_id,
                'shift_id' => $shift,
                'from' => $request->from,
                'to' => $request->to,
                'off_days' => json_encode($offDays), // Store as a simple array of dates
                'total_hrs' => $request->total_hrs[$shift],
                'status' => 1,
            ]);
        }

        return redirect()->route('schedules.index')->with('success', 'Schedule saved successfully.');
    }




    public function update(Request $request,)
    {
        // $shiftGroupRoster['updated_by'] = auth()->user()->id;
    }

    // public function destroy(ShiftGroupRoster $shiftEmployeeRoster ,$id)
    // {

    //     $ShiftGroupRoster = Shift_group::find($id);

    //     if ($ShiftGroupRoster) {
    //         $ShiftGroupRoster->deleted_by = auth()->user()->id;
    //         $ShiftGroupRoster->save();
    //         $ShiftGroupRoster->delete();

    //         return redirect()->route('shift-employee-roster.index')
    //             ->with('success', 'Data Trashted Successfully');
    //     }    

    //     return redirect()->route('shift-employee-roster.index')
    //         ->with('error', 'Data not found');
    // }
}
