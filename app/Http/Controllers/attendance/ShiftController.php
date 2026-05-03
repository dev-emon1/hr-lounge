<?php

namespace App\Http\Controllers\attendance;

use App\Http\Controllers\Controller;
use App\Models\admin\Blood;
use App\Models\admin\CompanyDefinition;
use App\Models\admin\CompanyHierarchy;
use App\Models\attendance\Shift;
use App\Models\attendance\Shift_group;
use App\Models\attendance\ShiftBreak;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

use function Termwind\render;

class ShiftController extends Controller
{
    /**
     * Display a listing of the resource.
     */

     function __construct()
    {
        $this->middleware(['permission:Shift Information-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Shift Information-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Shift Information-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Shift Information-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['shifts'] = Shift::all();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Attendance/Shift/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $data['shiftgroups'] = Shift_group::get();
        $data['shiftbreaks'] = ShiftBreak::get();
        $data['definitions'] = CompanyDefinition::select('id','label_name')->get();
        $data['hierarchy'] = CompanyHierarchy::select('id','company_definition_id','hierarchy_name','upper_label','parent_label')->get();
        // dd($data['hierarchy']);
        return Inertia::render('Attendance/Shift/Create', $data);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        
        $data = [];
        $data = $request->all();
        // dd($data);
        $data['created_by'] = auth()->user()->id;

        if ($request->has('hierarchy_id') && is_array($request->input('hierarchy_id'))) {
            $data['hierarchy_id'] = json_encode($request->input('hierarchy_id'));
        } else {
            $data['hierarchy_id'] = null;
        }
        // Convert 'off_days' to a comma-separated string
        if ($request->has('off_days') && is_array($request->input('off_days'))) {
            $data['off_day'] = implode(',', $request->input('off_days'));
        }
        if ($request->hasAny(['shift_nature', 'shift_time', 'off_shift', 'continue', 'deduction', 'applicable', 'min_pre', 'min_post', 'max_pre', 'max_post', 'deduct_time', 'late_margin', 'absent_time', 'is_late', 'is_half','break_id'])) {
            $data['behaviour'] = json_encode([
                'shift_nature' => $request->input('shift_nature', $shift_nature ?? null),
                'shift_time' => $request->input('shift_time', $shift_time ?? null),
                'off_shift' => $request->input('off_shift', $off_shift ?? null),
                'continue' => $request->input('continue', $continue ?? null),
                'deduction' => $request->input('deduction', $deduction ?? null),
                'applicable' => $request->input('applicable', $applicable ?? null),
            ]);

            $data['overtime'] = json_encode([
                'min_pre' => $request->input('min_pre', $min_pre ?? null),
                'min_post' => $request->input('min_post', $min_post ?? null),
                'max_pre' => $request->input('max_pre', $max_pre ?? null),
                'max_post' => $request->input('max_post', $max_post ?? null),
                'deduct_time' => $request->input('deduct_time', $deduct_time ?? null),
            ]);

            $data['absence'] = json_encode([
                'late_margin' => $request->input('late_margin', $late_margin ?? null),
                'absent_time' => $request->input('absent_time', $absent_time ?? null),
                'is_late' => $request->input('is_late', $is_late ?? null),
                'is_half' => $request->input('is_half', $is_half ?? null),
            ]);
            $data['breaks'] = json_encode([
                'break_id' => $request->input('break_id', $break_id ?? null),
            ]);
        }
        $data['shift_color'] = sprintf("#%06X", mt_rand(0, 0xFFFFFF));
        // dd($data);
        Shift::create($data);
        return redirect()->route('shift.index')->with('success', 'Create Data Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(Shift $shift)
    {
        $data['shift'] = $shift->load(['company', 'shiftGroup', 'hierarchy']);
        $data['definitions'] = CompanyDefinition::select('id','label_name')->get();
        $data['hierarchy'] = CompanyHierarchy::select('id','company_definition_id','hierarchy_name','upper_label','parent_label')->get();
        // dd(  $data['shift']);


        // Parse times using Carbon
        $inTime = Carbon::parse($shift->start_time);
        $outTime = Carbon::parse($shift->end_time);

        $inMargin = Carbon::parse($shift->start_margin);
        $outMargin = Carbon::parse($shift->end_margin);

        // Format times and calculate working hours
        $shift->formatted_in_time = $inTime->format('h:i A');
        $shift->formatted_out_time = $outTime->format('h:i A');
        $shift->working_hours = $inTime->diff($outTime)->format('%h hours %i minutes');

        $shift->formatted_in_margin = $inMargin->format('h:i A');
        $shift->formatted_out_margin = $outMargin->format('h:i A');

        $shift->overtime_details = json_decode($shift->overtime, true);
        $shift->behaviour_details = json_decode($shift->behaviour, true);
        $shift->absence_details = json_decode($shift->absence, true);
        $shift->breaks_details = json_decode($shift->breaks, true);
        return Inertia::render('Attendance/Shift/Show', $data);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Shift $shift)
    {
        $data['shift'] = $shift;
        $data['shiftbreaks'] = ShiftBreak::get();
        $data['shiftgroups'] = Shift_group::get();
        $data['definitions'] = CompanyDefinition::select('id','label_name')->get();
        $data['hierarchy'] = CompanyHierarchy::select('id','company_definition_id','hierarchy_name','upper_label','parent_label')->get();
        return Inertia::render('Attendance/Shift/Edit', $data);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Shift $shift)
    {
        // dd($request->all());

        $data = [];
        $data = $request->all();
        $data['status'] = $request->status;
        $data['updated_by'] = auth()->user()->id;
        // dd($data['status']);
        // Convert 'off_days' to a comma-separated string
        if ($request->has('off_days') && is_array($request->input('off_days'))) {
            $data['off_day'] = implode(',', $request->input('off_days'));
        }

        if ($request->hasAny(['shift_nature', 'shift_time', 'off_shift', 'continue', 'deduction', 'applicable', 'min_pre', 'min_post', 'max_pre', 'max_post', 'deduct_time', 'late_margin', 'absent_time', 'is_late', 'is_half','break_id'])) {
            $data['behaviour'] = json_encode([
                'shift_nature' => $request->input('shift_nature', $shift_nature ?? null),
                'shift_time' => $request->input('shift_time', $shift_time ?? null),
                'off_shift' => $request->input('off_shift', $off_shift ?? null),
                'continue' => $request->input('continue', $continue ?? null),
                'deduction' => $request->input('deduction', $deduction ?? null),
                'applicable' => $request->input('applicable', $applicable ?? null),
            ]);

            $data['overtime'] = json_encode([
                'min_pre' => $request->input('min_pre', $min_pre ?? null),
                'min_post' => $request->input('min_post', $min_post ?? null),
                'max_pre' => $request->input('max_pre', $max_pre ?? null),
                'max_post' => $request->input('max_post', $max_post ?? null),
                'deduct_time' => $request->input('deduct_time', $deduct_time ?? null),
            ]);

            $data['absence'] = json_encode([
                'late_margin' => $request->input('late_margin', $late_margin ?? null),
                'absent_time' => $request->input('absent_time', $absent_time ?? null),
                'is_late' => $request->input('is_late', $is_late ?? null),
                'is_half' => $request->input('is_half', $is_half ?? null),
            ]);
            $data['breaks'] = json_encode([
                'break_id' => $request->input('break_id', $break_id ?? null),
            ]);

            // dd($data);
            $shift->update($data);
            return redirect()->route('shift.index')->with('success', 'Updated Data Successfully');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Shift $shift,$id)
    {
        // dd($shift_group);
        $shift = Shift::find($id);

        if ($shift) {
            $shift->deleted_by = auth()->user()->id;
            $shift->save();
            $shift->delete();
            
            return redirect()->route('shift.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('shift.index')
            ->with('error', 'Data not found');
   
    }
    public function trash()
    {
        $data['shifts'] = Shift::onlyTrashed()->get();
        // dd( $data['shiftgroups']);
        return Inertia::render('Attendance/Shift/Trash', $data);
    }

    public function restore($id)
    {
        $shift = Shift::onlyTrashed()->find($id);
        // dd($Shift_group);

        $shift->restore();
        return redirect()->route('shift.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $Shift = Shift::onlyTrashed()->find($id);
        // dd($Shift_group);

        $Shift->forceDelete();
        return redirect()->route('shift.trash')->with('success', 'Data Deleted Successfully');
    }
}
