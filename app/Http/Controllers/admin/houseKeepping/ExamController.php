<?php

namespace App\Http\Controllers\admin\houseKeepping;

use App\Http\Controllers\Controller;
use App\Models\admin\Exam;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ExamController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Exam Name-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Exam Name-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Exam Name-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Exam Name-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['exams'] = Exam::where('created_by', auth()->user()->id)
            ->orWhere('created_by', null)
            ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Exam/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json();
        } else {
            return Inertia::render('Admin/HouseKeeping/Exam/Create');
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Exam $exam)
    {
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $exam->create($data);

        return redirect()->route('exam.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Exam $exam)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Exam $exam, Request $request)
    {
        $data['exam'] = $exam;
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
        return Inertia::render('Admin/HouseKeeping/Exam/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Exam $exam)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $exam->update($data);

        return redirect()->route('exam.index')->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Exam $exam)
    {
        if ($exam) {
            $exam->deleted_by = auth()->user()->id;
            $exam->save();
            $exam->delete();

            return redirect()->route('exam.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()->route('exam.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['exams'] = Exam::onlyTrashed()->latest()->get();
        return Inertia::render('Admin/HouseKeeping/Exam/Trash', $data);
    }
    public function restore($id)
    {
        $exam = Exam::onlyTrashed()->find($id);
        $exam->restore();
        return redirect()->route('exam.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $exam = Exam::onlyTrashed()->find($id);
        $exam->forceDelete();
        return redirect()->route('exam.trash')->with('success', 'Data Deleted Successfully');
    }
}
