<?php

namespace App\Http\Controllers\admin\workstructure;

use App\Http\Controllers\Controller;
use App\Models\admin\Ctitle;
use App\Models\admin\Salarygrade;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CtitleController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Corporate Title-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Corporate Title-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Corporate Title-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Corporate Title-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['ctitles'] = Ctitle::with('salarygrade')->where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();
        // dd($data['ctitles']);
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/WorkStructure/Ctitle/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $data['salarygrades'] = Salarygrade::get();
        return Inertia::render('Admin/WorkStructure/Ctitle/Create', $data);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Ctitle $ctitle)
    {
        // dd($request->all());
        $data = $request->all();

        $data['status'] = $request->status ?? 1;
        $data['created_by'] = auth()->user()->id;
        // dd($data);
        $ctitle->create($data);

        return redirect()->route('ctitle.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Ctitle $ctitle)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Ctitle $ctitle)
    {
        $data['ctitle'] = $ctitle;
        $data['salarygrades'] = Salarygrade::get();
        // $data['currencies'] = DB::table('currencies')->get();
        return Inertia::render('Admin/WorkStructure/Ctitle/Edit', $data);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Ctitle $ctitle)
    {
        $data = $request->all();

        $data['status'] = $request->status ?? 1;
        $data['updated_by'] = auth()->user()->id;
        // dd($data);
        $ctitle->update($data);

        return redirect()->route('ctitle.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Ctitle $ctitle)
    {
        if ($ctitle) {
            $ctitle->deleted_by = auth()->user()->id;
            $ctitle->save();
            $ctitle->delete();
            
            return redirect()->route('ctitle.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('ctitle.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['ctitles'] = Ctitle::with('salarygrade')->onlyTrashed()->latest()->get();
        return Inertia::render('Admin/WorkStructure/Ctitle/Trash', $data);
    }
    public function restore($id)
    {
        $ctitle = Ctitle::onlyTrashed()->find($id);
        $ctitle->restore();
        return redirect()->route('ctitle.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $ctitle = Ctitle::onlyTrashed()->find($id);
        $ctitle->forceDelete();
        return redirect()->route('ctitle.trash')->with('success', 'Data Deleted Successfully');
    }
}
