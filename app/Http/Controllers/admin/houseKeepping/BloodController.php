<?php

namespace App\Http\Controllers\admin\houseKeepping;

use App\Http\Controllers\Controller;
use App\Models\admin\Blood;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class BloodController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $data['bloods'] = Blood::get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Blood/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // $data['created_by'] = auth()->user()->id;
    }

    /**
     * Display the specified resource.
     */
    public function show(Blood $blood)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Blood $blood)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Blood $blood)
    {
        // $data['updated_by'] = auth()->user()->id;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Blood $blood,$id)
    {
        // $blood = Blood::find($id);

        // if ($blood) {
        //     $blood->deleted_by = auth()->user()->id;
        //     $blood->save();
        //     $blood->delete();
            
        //     return redirect()->route('location.index')
        //         ->with('success', 'Data Trashted Successfully');
        // }    

        // return redirect()->route('location.index')
        //     ->with('error', 'Data not found');
    }
    public function trash()
    {
        $data['user'] = auth()->user();
        // $data['locations'] = Location::latest()->onlyTrashed()->paginate(15);
        return Inertia::render('Admin/ComProfile/Branch/Trash', $data);
    }

    public function restore($id)
    {
        // $location = Location::onlyTrashed()->find($id);
        // $location->restore();
        return redirect()->route('location.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        // $location = Location::onlyTrashed()->find($id);
        // $location->forceDelete();
        return redirect()->route('location.trash')->with('success', 'Data Deleted Successfully');
    }
}
