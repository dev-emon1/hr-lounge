<?php

namespace App\Http\Controllers\admin\workstructure;

use App\Http\Controllers\Controller;
use App\Models\admin\Ctitle;
use App\Models\admin\Designation;
use App\Models\admin\JobDescription;
use App\Models\admin\Salarygrade;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class JobDescriptionController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Job Description-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Job Description-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Job Description-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Job Description-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['jobDescriptions'] = JobDescription::with('salarygrade', 'ctitle', 'designation')->where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();

        if ($request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/WorkStructure/JobDescription/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $data['salarygrades'] = Salarygrade::get();
        $data['ctitles'] = Ctitle::get();
        $data['designations'] = Designation::get();
        return Inertia::render('Admin/WorkStructure/JobDescription/Create', $data);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, JobDescription $jobDescription)
    {
        $data = $request->all();

        $data['status'] = $request->status ?? 1;
        $data['created_by'] = auth()->user()->id;
        // Handle file upload
        if ($request->hasFile('file')) {
            $rand = rand(10, 100);
            $fileName = time() . $rand . '.' . $request->file('file')->extension();
            $request->file('file')->move(public_path('/images/description/'), $fileName);
            $data['file'] = $fileName;
        } else {
            unset($data['file']);
        }

        // dd($data);
        $jobDescription->create($data);

        return redirect()->route('jobDescription.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(JobDescription $jobDescription)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(JobDescription $jobDescription)
    {
        $data['jobDescription'] = $jobDescription;
        $data['salarygrades'] = Salarygrade::get();
        $data['ctitles'] = Ctitle::get();
        $data['designations'] = Designation::get();
        return Inertia::render('Admin/WorkStructure/JobDescription/Edit', $data);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, JobDescription $jobDescription)
    {
        $data = $request->all();

        $data['status'] = $request->status ?? 1;
        $data['updated_by'] = auth()->user()->id;
        // Handle file upload
        if ($request->hasFile('file')) {
            $rand = rand(10, 100);
            $fileName = time() . $rand . '.' . $request->file('file')->extension();
            $request->file('file')->move(public_path('/images/description/'), $fileName);
            $data['file'] = $fileName;
        } else {
            unset($data['file']);
        }

        // dd($data);
        $jobDescription->update($data);

        return redirect()->route('jobDescription.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(JobDescription $jobDescription)
    {
        if ($jobDescription) {
            $jobDescription->deleted_by = auth()->user()->id;
            $jobDescription->save();
            $jobDescription->delete();
            
            return redirect()->route('jobDescription.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('jobDescription.index')
            ->with('error', 'Data not found');
    
    }

    public function trash()
    {
        $data['jobDescriptions'] = JobDescription::with('salarygrade', 'ctitle', 'designation')->onlyTrashed()->latest()->get();
        return Inertia::render('Admin/WorkStructure/JobDescription/Trash', $data);
    }
    public function restore($id)
    {
        $jobDescription = JobDescription::onlyTrashed()->find($id);
        $jobDescription->restore();
        return redirect()->route('jobDescription.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $jobDescription = JobDescription::onlyTrashed()->find($id);
        $jobDescription->forceDelete();
        return redirect()->route('jobDescription.trash')->with('success', 'Data Deleted Successfully');
    }
}
