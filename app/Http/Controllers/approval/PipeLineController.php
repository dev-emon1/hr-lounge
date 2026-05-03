<?php

namespace App\Http\Controllers\approval;

use App\Http\Controllers\Controller;
use App\Models\approval\UserGroup;
use App\Models\PipeLine;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PipeLineController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json();
        } else {
            return Inertia::render('Approval/PipeLine/Index', );
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $userGroups = UserGroup::with('users')
            ->latest()
            ->get();
        $data = [
            'userGroups' => $userGroups,
        ];
        // dd($userGroups);
         if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Approval/PipeLine/Create', $data);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        dd($request->all());
    }

    /**
     * Display the specified resource.
     */
    public function show(PipeLine $pipeLine)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(PipeLine $pipeLine)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, PipeLine $pipeLine)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(PipeLine $pipeLine)
    {
        //
    }
}
