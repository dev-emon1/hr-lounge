<?php

namespace App\Http\Controllers\admin\companyProfile;

use App\Http\Controllers\Controller;
use App\Http\Requests\RequestCompanyHierarchy;
use App\Models\admin\CompanyDefinition;
use App\Models\admin\CompanyHierarchy;
use App\Models\Category;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class CompanyHierarchyController extends Controller
{
    /**
     * Display a listing of the resource. 
     */
    function __construct() 
    {
        $this->middleware(['permission:Company Hierarchy-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Company Hierarchy-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Company Hierarchy-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Company Hierarchy-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['hierarchys'] = CompanyHierarchy::with('companydef','parent')->where('created_by', auth()->user()->id)->get();
        // dd($data['hierarchys']);

        if ($request->is('api/*') || $request->wantsJson()){
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/ComHierarchy/Index', $data);
        }

    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $id = auth()->user()->id;
        $data['allusers'] = User::where('client_id', $id)->get();
        $data['cdefs'] = CompanyDefinition::where('created_by', auth()->user()->id)->get();
        $data['hierarchys'] = CompanyHierarchy::with('companydef')->where('created_by', auth()->user()->id)->get();

        $data['countries'] = DB::table('countries')->select('id', 'name')->get()->toArray();
        $data['states'] = DB::table('states')->select('id','country_id','name')->get()->toArray();
        $data['cities'] = DB::table('cities')->select('id','country_id','state_id','name')->get()->toArray();

        // dd($data['hierarchys']);
        if ($request->is('api/*') || $request->wantsJson()){
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/ComHierarchy/Create', $data);
        }
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(RequestCompanyHierarchy  $request)
    {
        // dd($request->all());
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

         // Handle logo upload
        if ($request->hasFile('logo')) {
            $rand = rand(10, 100);
            $imageName = time() . $rand . '.' . $request->file('logo')->extension();
            $request->file('logo')->move(public_path('/images/company/'), $imageName);
            $data['logo'] = $imageName;
        } else {
            unset($data['logo']);
        }
         // Handle header image upload
        if ($request->hasFile('header_img')) {
            $rand = rand(10, 100);
            $headerImageName = time() . $rand . '.' . $request->file('header_img')->extension();
            $request->file('header_img')->move(public_path('/images/company/'), $headerImageName);
            $data['header_img'] = $headerImageName;
        } else {
            unset($data['header_img']);
        }

        // Handle footer image upload
        if ($request->hasFile('footer_img')) {
            $rand = rand(10, 100);
            $footerImageName = time() . $rand . '.' . $request->file('footer_img')->extension();
            $request->file('footer_img')->move(public_path('/images/company/'), $footerImageName);
            $data['footer_img'] = $footerImageName;
        } else {
            unset($data['footer_img']);
        }

        // dd($data);
        CompanyHierarchy::create($data);

        return redirect()->route('companyHierarchy.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(CompanyHierarchy $companyHierarchy)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request,CompanyHierarchy $companyHierarchy )
    {
        $data['cdeh'] = $companyHierarchy;
        $id = auth()->user()->id;
        $data['hierarchys'] = CompanyHierarchy::with('companydef')->get();
        $data['allusers'] = User::where('client_id', $id)->get();
        $data['countries'] = DB::table('countries')->select('id', 'name')->get()->toArray();
        $data['states'] = DB::table('states')->select('id','country_id','name')->get()->toArray();
        $data['cities'] = DB::table('cities')->select('id','country_id','state_id','name')->get()->toArray();

        // dd( $data['states']);
        $data['cdefs'] = CompanyDefinition::get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/ComHierarchy/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(RequestCompanyHierarchy $request, CompanyHierarchy $companyHierarchy)
    {
        // dd($request->all());
        $data = $request->all();
        
        $data['updated_by'] = auth()->user()->id;
         // Handle logo upload
        if ($request->hasFile('logo')) {
            $rand = rand(10, 100);
            $imageName = time() . $rand . '.' . $request->file('logo')->extension();
            $request->file('logo')->move(public_path('/images/company/'), $imageName);
            $data['logo'] = $imageName;
        } else {
            unset($data['logo']);
        }
         // Handle header image upload
        if ($request->hasFile('header_img')) {
            $rand = rand(10, 100);
            $headerImageName = time() . $rand . '.' . $request->file('header_img')->extension();
            $request->file('header_img')->move(public_path('/images/company/'), $headerImageName);
            $data['header_img'] = $headerImageName;
        } else {
            unset($data['header_img']);
        }

        // Handle footer image upload
        if ($request->hasFile('footer_img')) {
            $rand = rand(10, 100);
            $footerImageName = time() . $rand . '.' . $request->file('footer_img')->extension();
            $request->file('footer_img')->move(public_path('/images/company/'), $footerImageName);
            $data['footer_img'] = $footerImageName;
        } else {
            unset($data['footer_img']);
        }

        // dd($data);
        $companyHierarchy->update($data);

        return redirect()->route('companyHierarchy.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(CompanyHierarchy $companyHierarchy)
    {
        if ($companyHierarchy) {
            $companyHierarchy->deleted_by = auth()->user()->id;
            $companyHierarchy->save();
            $companyHierarchy->delete();
            
            return redirect()->route('companyHierarchy.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('companyHierarchy.index')
            ->with('error', 'Data not found');
        }

    public function trash()
    {
        $data['companydeh'] = CompanyHierarchy::latest()->onlyTrashed()->paginate(15);
        return Inertia::render('Admin/ComProfile/ComHierarchy/Trash', $data);
    }

    public function restore($id)
    {
        $companydeh = CompanyHierarchy::onlyTrashed()->find($id);
        $companydeh->restore();
        return redirect()->route('companyHierarchy.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $companydeh = CompanyHierarchy::onlyTrashed()->find($id);
        $companydeh->forceDelete();
        return redirect()->route('companyHierarchy.trash')->with('success', 'Data Deleted Successfully');
    }
}
