<?php

namespace App\Http\Controllers\admin\companyProfile;

use App\Http\Controllers\Controller;
use App\Http\Requests\CompanyDefinition as RequestsCompanyDefinition;
use App\Models\admin\CompanyDefinition;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CompanyDefinitionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    function __construct()
    {
        $this->middleware(['permission:Company Definition-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Company Definition-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Company Definition-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Company Definition-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['cdefs'] = CompanyDefinition::where('created_by', auth()->user()->id)->get();
        // $userId = auth()->id(); // returns null if not logged in
        // $data['cdefs'] = $userId
        //     ? CompanyDefinition::where('created_by', $userId)->get()
        //     : collect(); // empty collection if no user

        // dd( $data['cdefs']);
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/ComDef/Index', $data);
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
            return Inertia::render('Admin/ComProfile/ComDef/Create');
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        $data = [
            'label_name' =>  $request->label_name,
            'status' =>  $request->status ? $request->status  : 1,
            'created_by' =>  auth()->user()->id
        ];
        CompanyDefinition::create($data);

        return redirect()->route('companydef.index')
            ->withInput()->with('success', 'Updated successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(CompanyDefinition $companyDefinition)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, CompanyDefinition $companydef)
    {
        $data['cdef'] = $companydef;

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/ComDef/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */

    public function update(Request $request, CompanyDefinition $companydef)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $companydef->update($data);

        return redirect()->route('companydef.index')
            ->withInput()->with('success', 'Updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(CompanyDefinition $companydef, $id)
    {

        $companydef = CompanyDefinition::find($id);

        if ($companydef) {
            $companydef->deleted_by = auth()->user()->id;
            $companydef->save();
            $companydef->delete();

            return redirect()->route('companydef.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()->route('companydef.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['companydef'] = CompanyDefinition::latest()->onlyTrashed()->paginate(15);
        return Inertia::render('Admin/ComProfile/ComDef/Trash', $data);
    }

    public function restore($id)
    {
        $companydef = CompanyDefinition::onlyTrashed()->find($id);
        $companydef->restore();
        return redirect()->route('companydef.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $companydef = CompanyDefinition::onlyTrashed()->find($id);
        $companydef->forceDelete();
        return redirect()->route('companydef.trash')->with('success', 'Data Deleted Successfully');
    }

    // search


    // public function search(Request $request)
    // {
    //     $perPage = 2; // Number of items per page

    //     if ($request->filled('search')) {
    //         $datas = CompanyDefinition::search($request->search)->paginate($perPage);
    //     } else {
    //         $datas = CompanyDefinition::paginate($perPage);
    //     }
    //     return view('search', compact('datas'));
    // }
    public function search(Request $request)
    {
        $perPage = 2; // Number of items per page
        $user = auth()->user();
        if ($request->filled('search')) {
            $datas = CompanyDefinition::search($request->search)->paginate($perPage);
        } else {
            $datas = CompanyDefinition::paginate($perPage);
        }

        return Inertia::render('Search/Search', [
            'user' => $user,
            'datas' => $datas,
            'search' => $request->search
        ]);
    }
}
