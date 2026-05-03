<?php

namespace App\Http\Controllers\admin\houseKeepping;

use App\Http\Controllers\Controller;
use App\Models\admin\Education;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class EducationController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Education Board-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Education Board-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Education Board-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Education Board-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['educations'] = Education::where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Education/Index', $data);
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
        return Inertia::render('Admin/HouseKeeping/Education/Create');
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Education $education)
    {
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $education->create($data);

        return redirect()->route('education.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Education $education)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Education $education, Request $request)
    {
        $data['education'] = $education;
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
        return Inertia::render('Admin/HouseKeeping/Education/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Education $education)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $education->update($data);

        return redirect()->route('education.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Education $education)
    {
        if ($education) {
            $education->deleted_by = auth()->user()->id;
            $education->save();
            $education->delete();
            
            return redirect()->route('education.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('education.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['educations'] = Education::onlyTrashed()->latest()->get();
        return Inertia::render('Admin/HouseKeeping/Education/Trash', $data);
    }
    public function restore($id)
    {
        $education = Education::onlyTrashed()->find($id);
        $education->restore();
        return redirect()->route('education.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $education = Education::onlyTrashed()->find($id);
        $education->forceDelete();
        return redirect()->route('education.trash')->with('success', 'Data Deleted Successfully');
    }
}
