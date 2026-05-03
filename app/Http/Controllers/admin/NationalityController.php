<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\admin\Nationality;
use Illuminate\Http\Request;

class NationalityController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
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
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Nationality $nationality)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Nationality $nationality)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Nationality $nationality)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Nationality $nationality,$id)
    {
        // $nationality = Nationality::find($id);

        // if ($nationality) {
        //     $nationality->deleted_by = auth()->user()->id;
        //     $nationality->save();
        //     $nationality->delete();
            
        //     return redirect()->route('users.index')
        //         ->with('success', 'Data Trashted Successfully');
        // }    

        // return redirect()->route('users.index')
        //     ->with('error', 'Data not found');
    }
}
