<?php

namespace App\Http\Controllers\admin\houseKeepping;

use App\Http\Controllers\Controller;
use App\Models\admin\Marital;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class MaritalController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $data['marits'] = Marital::get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Marital/Index', $data);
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
    public function show(Marital $marital)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Marital $marital)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Marital $marital)
    {
        // $data['updated_by'] = auth()->user()->id;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Marital $marital,$id)
    {
        // $marital = Marital::find($id);

        // if ($marital) {
        //     $marital->deleted_by = auth()->user()->id;
        //     $marital->save();
        //     $marital->delete();
            
        //     return redirect()->route('users.index')
        //         ->with('success', 'Data Trashted Successfully');
        // }    

        // return redirect()->route('users.index')
        //     ->with('error', 'Data not found');
    }
}
