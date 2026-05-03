<?php

namespace App\Http\Controllers\attendance;

use App\Http\Controllers\Controller;
use App\Models\attendance\Shift;
use App\Models\attendance\ShiftBreak;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ShiftBreakController extends Controller
{
    /**
     * Display a listing of the resource.
     */

     function __construct()
    {
        $this->middleware(['permission:Break-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Break-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Break-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Break-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['shiftBreaks'] = ShiftBreak::get();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Attendance/Break/Index', $data);
        }
        // return Inertia::render("", $shift);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json();
        } else {
            return Inertia::render('Attendance/Break/Create');
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        // dd($data);

        ShiftBreak::create($data);
        return redirect()->route('shift-break.index')->with('success', 'Create Data Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(ShiftBreak $shiftBreak)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(ShiftBreak $shiftBreak, Request $request)
    {
        $data['shiftBreak'] = $shiftBreak;

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Attendance/Break/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, ShiftBreak $shiftBreak)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        // dd($data);
        $shiftBreak->update($data);
        return redirect()->route('shift-break.index')->with('success', 'Update Data Successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ShiftBreak $shiftBreak,$id)
    {
        // dd('$shiftBreak');
    
        $shiftBreak = ShiftBreak::find($id);

        if ($shiftBreak) {
            $shiftBreak->deleted_by = auth()->user()->id;
            $shiftBreak->save();
            $shiftBreak->delete();
            
            return redirect()->route('shift-break.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('shift-break.index')
            ->with('error', 'Data not found');
    }
    public function trash()
    {
        $data['shiftBreaks'] = ShiftBreak::onlyTrashed()->get();
        // dd( $data['shiftgroups']);
        return Inertia::render('Attendance/Break/Trash', $data);
    }

    public function restore($id)
    {
        $shiftBreak = ShiftBreak::onlyTrashed()->find($id);
        // dd($shiftBreak);

        $shiftBreak->restore();
        return redirect()->route('shift-break.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $shiftBreak = ShiftBreak::onlyTrashed()->find($id);
        // dd($shiftBreak);

        $shiftBreak->forceDelete();
        return redirect()->route('shift-break.trash')->with('success', 'Data Deleted Successfully');
    }
}
