<?php

namespace App\Http\Controllers\admin\workstructure;

use App\Http\Controllers\Controller;
use App\Models\admin\Currency;
use App\Models\admin\Salarygrade;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class SalarygradeController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Salary Grade-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Salary Grade-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Salary Grade-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Salary Grade-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['salarygrades'] = Salarygrade::with('currency')->where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();

        if ($request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/WorkStructure/SalaryGrade/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $data['currencies'] = Currency::get();
        return Inertia::render('Admin/WorkStructure/SalaryGrade/Create', $data);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Salarygrade $salarygrade)
    {
        $data = $request->all();

        $data['status'] = $request->status ?? 1;
        $data['created_by'] = auth()->user()->id;
        // dd($data);
        $salarygrade->create($data);

        return redirect()->route('salarygrade.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Salarygrade $salarygrade)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Salarygrade $salarygrade)
    {
        $data['salarygrade'] = $salarygrade;
        $data['currencies'] = Currency::get();
        // $data['currencies'] = DB::table('currencies')->get();
        return Inertia::render('Admin/WorkStructure/SalaryGrade/Edit', $data);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Salarygrade $salarygrade)
    {
        $data = $request->all();

        $data['status'] = $request->status ?? 1;
        $data['updated_by'] = auth()->user()->id;
        // dd($data);
        $salarygrade->update($data);

        return redirect()->route('salarygrade.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Salarygrade $salarygrade)
    {
        if ($salarygrade) {
            $salarygrade->deleted_by = auth()->user()->id;
            $salarygrade->save();
            $salarygrade->delete();
            
            return redirect()->route('salarygrade.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('salarygrade.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['salarygrades'] = Salarygrade::with('currency')->onlyTrashed()->latest()->get();
        return Inertia::render('Admin/WorkStructure/SalaryGrade/Trash', $data);
    }
    public function restore($id)
    {
        $salarygrade = Salarygrade::onlyTrashed()->find($id);
        $salarygrade->restore();
        return redirect()->route('salarygrade.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $salarygrade = Salarygrade::onlyTrashed()->find($id);
        $salarygrade->forceDelete();
        return redirect()->route('salarygrade.trash')->with('success', 'Data Deleted Successfully');
    }
}
