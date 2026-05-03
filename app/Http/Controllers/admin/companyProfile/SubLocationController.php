<?php

namespace App\Http\Controllers\admin\companyProfile;

use App\Http\Controllers\Controller;
use App\Models\admin\SubLocation;
use App\Http\Requests\StoreSubLocationRequest;
use App\Http\Requests\UpdateSubLocationRequest;
use App\Models\admin\Location;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SubLocationController extends Controller
{
    /**
     * Display a listing of the resource.
     */

     function __construct()
    {
        $this->middleware(['permission:Sub Location-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Sub Location-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Sub Location-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Sub Location-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['subLocation'] = SubLocation::with('location','username')->where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->latest()->get();
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/SubLocation/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $id = auth()->user()->id;
        $data['allusers'] = User::where('client_id', $id)->get();

        $data['locations'] = Location::where('created_by', auth()->user()->id)->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
        return Inertia::render('Admin/ComProfile/SubLocation/Create', $data);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreSubLocationRequest $request, SubLocation $subLocation)
    {
        // child_cat_id,location_id,head_of_sub_location,description

        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // Handle logo upload
        // if ($request->hasFile('logo')) {
        //     $rand = rand(10, 100);
        //     $imageName = time() . $rand . '.' . $request->file('logo')->extension();
        //     $request->file('logo')->move(public_path('/images/company/'), $imageName);
        //     $data['logo'] = $imageName;
        // } else {
        //     unset($data['logo']);
        // }

        // dd($data);
        $subLocation->create($data);

        return redirect()->route('subLocation.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(SubLocation $subLocation)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, SubLocation $subLocation)
    {
        $data['subLocation'] = $subLocation;
        $id = auth()->user()->id;
        $data['allusers'] = User::where('client_id', $id)->get();
        $data['locations'] = Location::where('created_by', auth()->user()->id)->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/SubLocation/Edit', $data);
        }


    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateSubLocationRequest $request, SubLocation $subLocation)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // Handle logo upload
        // if ($request->hasFile('logo')) {
        //     $rand = rand(10, 100);
        //     $imageName = time() . $rand . '.' . $request->file('logo')->extension();
        //     $request->file('logo')->move(public_path('/images/company/'), $imageName);
        //     $data['logo'] = $imageName;
        // } else {
        //     unset($data['logo']);
        // }

        // dd($data);
        $subLocation->update($data);

        return redirect()->route('subLocation.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */

    public function destroy(SubLocation $subLocation)
    {
        if ($subLocation) {
            $subLocation->deleted_by = auth()->user()->id;
            $subLocation->save();
            $subLocation->delete();
            
            return redirect()->route('subLocation.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('subLocation.index')
            ->with('error', 'Data not found');
        }

    public function trash()
    {
        // $data['locations'] = SubLocation::latest()->onlyTrashed()->paginate(15);
        $data['subLocation'] = SubLocation::with('location','username')->latest()->onlyTrashed()->paginate(10);
        return Inertia::render('Admin/ComProfile/SubLocation/Trash', $data);
    }

    public function restore($id)
    {
        $subLocation = SubLocation::onlyTrashed()->find($id);
        $subLocation->restore();
        return redirect()->route('subLocation.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $subLocation = SubLocation::onlyTrashed()->find($id);
        $subLocation->forceDelete();
        return redirect()->route('subLocation.trash')->with('success', 'Data Deleted Successfully');
    }
}
