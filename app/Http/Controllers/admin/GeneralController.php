<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\admin\General;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class GeneralController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $data['generals'] = General::select('id', 'title', 'slogan', 'logo', 'bgi')->where('created_by', auth()->user()->id)
            ->orWhere('created_by', null)
            ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ThemeOption/General/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $data['timezones'] = DB::table('timezones')->select('*')->get();
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ThemeOption/General/Create', $data);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, General $general)
    {
        // dd($request->all());
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;
        // Handle file upload
        if ($request->hasFile('logo')) {
            $rand = rand(10, 100);
            $fileName = time() . $rand . '.' . $request->file('logo')->extension();
            $request->file('logo')->move(public_path('/images/theme/'), $fileName);
            $data['logo'] = $fileName;
        } else {
            unset($data['logo']);
        }
        if ($request->hasFile('bgi')) {
            $rand = rand(10, 100);
            $fileName = time() . $rand . '.' . $request->file('bgi')->extension();
            $request->file('bgi')->move(public_path('/images/theme/'), $fileName);
            $data['bgi'] = $fileName;
        } else {
            unset($data['bgi']);
        }

        // dd($data);
        $general->create($data);

        return redirect()->route('general.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(General $general)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(General $general, Request $request)
    {
        $data['general'] = $general;
        $data['timezones'] = DB::table('timezones')->select('*')->get();
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ThemeOption/General/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, General $general)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;
        // Handle file upload
        if ($request->hasFile('logo')) {
            $rand = rand(10, 100);
            $fileName = time() . $rand . '.' . $request->file('logo')->extension();
            $request->file('logo')->move(public_path('/images/theme/'), $fileName);
            $data['logo'] = $fileName;
        } else {
            unset($data['logo']);
        }
        if ($request->hasFile('bgi')) {
            $rand = rand(10, 100);
            $fileName = time() . $rand . '.' . $request->file('bgi')->extension();
            $request->file('bgi')->move(public_path('/images/theme/'), $fileName);
            $data['bgi'] = $fileName;
        } else {
            unset($data['bgi']);
        }

        // dd($data);
        $general->update($data);

        return redirect()->route('general.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(General $general, $id)
    {
        $general = General::find($id);

        if ($general) {
            $general->deleted_by = auth()->user()->id;
            $general->save();
            $general->delete();

            return redirect()->route('general.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()->route('general.index')
            ->with('error', 'Data not found');
    }
}
