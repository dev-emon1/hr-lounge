<?php

namespace App\Http\Controllers\admin\companyProfile;

use App\Http\Controllers\Controller;

use App\Http\Requests\StoreLocationRequest;
use App\Http\Requests\UpdateLocationRequest;
use App\Models\admin\Location;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class LocationController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Location-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Location-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Location-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Location-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['locations'] = Location::where('created_by', auth()->user()->id)
            ->orWhere('created_by', null)
            ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/Location/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $id = auth()->user()->id;
        $data['allusers'] = User::where('client_id', $id)->get();

        $data['countries'] = DB::table('countries')->select('id', 'name')->get()->toArray();
        $data['states'] = DB::table('states')->select('id', 'country_id', 'name')->get()->toArray();
        $data['cities'] = DB::table('cities')->select('id', 'country_id', 'state_id', 'name')->get()->toArray();
        $data['timezones'] = DB::table('timezones')->select('*')->get();
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/Location/Create', $data);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    // StoreLocationRequest
    public function store(StoreLocationRequest $request, Location $location)
    {
        //child_cat_id, location_name, abbreviation, telephone, fax, email, url, address, country_id,state_id, city_id,time_zone_id , head, title_of_head, administrator, logo,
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

        // dd($data);
        $location->create($data);

        return redirect()->route('location.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Location $location)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, Location $location)
    {
        $data['location'] = $location;
        $id = auth()->user()->id;
        $data['allusers'] = User::where('client_id', $id)->get();

        $data['countries'] = DB::table('countries')->select('id', 'name')->get()->toArray();
        $data['states'] = DB::table('states')->select('id', 'country_id', 'name')->get()->toArray();
        $data['cities'] = DB::table('cities')->select('id', 'country_id', 'state_id', 'name')->get()->toArray();
        $data['timezones'] = DB::table('timezones')->select('*')->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComProfile/Location/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateLocationRequest $request, Location $location)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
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

        // dd($data);
        $location->update($data);

        return redirect()->route('location.index')
            ->withInput()->with('success', 'Updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */

    public function destroy(Location $location)
    {
        if ($location) {
            $location->deleted_by = auth()->user()->id;
            $location->save();
            $location->delete();

            return redirect()->route('location.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()->route('location.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['locations'] = Location::latest()->onlyTrashed()->paginate(15);
        return Inertia::render('Admin/ComProfile/Location/Trash', $data);
    }

    public function restore($id)
    {
        $location = Location::onlyTrashed()->find($id);
        $location->restore();
        return redirect()->route('location.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $location = Location::onlyTrashed()->find($id);
        $location->forceDelete();
        return redirect()->route('location.trash')->with('success', 'Data Deleted Successfully');
    }
}
