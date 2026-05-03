<?php

namespace App\Http\Controllers\leave;

use App\Http\Controllers\Controller;
use App\Models\leave\CalendarGroup;
use App\Models\leave\DayType;
use App\Models\leave\HolidayCalendar;
use App\Models\leave\HolidayType;
use App\Models\leave\LeaveYear;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class HolidayCalendarController extends Controller
{
    public function index()
    {
        $year = LeaveYear::get();
        $calendarGroup = CalendarGroup::get();
        $dayType = HolidayType::get();
        $holidayCalendarGroups = HolidayCalendar::select('leave_year_id', 'day_type_id', 'calendar_group_id', 'holidays')->with('dayType')->get();
        $holidayCalendarGroups = $holidayCalendarGroups->toArray();
        // dd($holidayCalendarGroups->toArray());
        $holidayCalendars = HolidayCalendar::with(['dayType'])
            ->select('leave_year_id', 'day_type_id', 'calendar_group_id', 'holidays', 'is_active')
            ->get()
            ->flatMap(function ($calendar) {
                $dates = json_decode($calendar->holidays, true);
                return collect($dates)->map(function ($date) use ($calendar) {
                    return [
                        'date' => $date,
                        'day_type_id' => $calendar->day_type_id,
                        'calendar_group_id' => $calendar->calendar_group_id,
                        'leave_year_id' => $calendar->leave_year_id,
                    ];
                });
            });

        // dd($holidayCalendars->toArray());
        return Inertia::render('Leave/LeaveCalendar/LeaveCalendar', [
            'year' => $year,
            'calendarGroups' => $calendarGroup,
            'dayType' => $dayType,
            'holidayCalendars' => $holidayCalendars,
            'holidayCalendarGroups' => $holidayCalendarGroups,
        ]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'year_id' => 'required|exists:leave_years,id',
            'calendar_group_id' => 'required|exists:calendar_groups,id',
            'selectedDays' => 'required|array|min:1',
            'selectedDays.*.date' => 'required|date',
            'selectedDays.*.day_type_id' => 'required|exists:holiday_types,id',
        ]);
        // dd($request->all());
        $groupedHolidays = collect($request->selectedDays)->groupBy('day_type_id');

        foreach ($groupedHolidays as $dayTypeId => $holidays) {
            HolidayCalendar::create([
                'leave_year_id' => $request->year_id,
                'calendar_group_id' => $request->calendar_group_id,
                'day_type_id' => $dayTypeId,
                'holidays' => $holidays->pluck('date'), // ✅ automatic JSON casting
                'is_active' => true,
                'created_by' => auth()->id(),
            ]);
        }

        return redirect()->back()->with('success', 'Holiday calendar saved successfully.');
    }

    public function update(Request $request)
    {
        $request->validate([
            'year_id' => 'required|exists:leave_years,id',
            'calendar_group_id' => 'required|exists:calendar_groups,id',
            'selectedDays' => 'required|array|min:1',
            'selectedDays.*.day_type_id' => 'required|exists:holiday_types,id',
            'selectedDays.*.date' => 'required|date',
        ]);

        // dd($request->all());
        // Group the selected days by day_type_id
        $groupedHolidays = collect($request->selectedDays)->groupBy('day_type_id');

        foreach ($groupedHolidays as $dayTypeId => $holidays) {
            // Skip if this dayTypeId doesn't exist
            $exists = DB::table('holiday_types')->where('id', $dayTypeId)->exists();
            if (!$exists) continue;
            // dd($holidays->toArray());
            HolidayCalendar::updateOrCreate(
                [
                    'leave_year_id' => $request->year_id,
                    'calendar_group_id' => $request->calendar_group_id,
                    'day_type_id' => $dayTypeId,
                ],
                [
                    'day_type_id' => $dayTypeId,
                    'holidays' => $holidays->pluck('date'),
                    'is_active' => true,
                    'updated_by' => auth()->id(),
                ]
            );
        }


        return redirect()->back()->with('success', 'Holiday calendar saved successfully.');
    }
}
