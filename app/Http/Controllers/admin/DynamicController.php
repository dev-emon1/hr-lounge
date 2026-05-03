<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\admin\Dynamic;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DynamicController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // $data['dynamics'] = Dynamic::with('category', 'subcategory', 'childcategory', 'subchildcategory')->get();
        $data['dynamics'] = Dynamic::where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();

        if ($request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/Dynamic/DynamicFields', $data);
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
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
         // Check if 'fields' is an array
         if (is_array($data['fields'])) {
            foreach ($data['fields'] as $field) {
                // Check if 'name' is set and not empty
                if (isset($field['name']) && !empty($field['name'])) {
                    Dynamic::create([
                        'name' => $field['name'],
                    ]);
                }
            }
        }

        return redirect()->route('dynamic.index')->with('success', 'Created successfully.');
    }


    /**
     * Display the specified resource.
     */
    public function show(Dynamic $dynamic)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Dynamic $dynamic)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Dynamic $dynamic)
    {
        // $data['updated_by'] = auth()->user()->id;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Dynamic $dynamic,$id)
    {
        $dynamic = Dynamic::find($id);

        if ($dynamic) {
            $dynamic->deleted_by = auth()->user()->id;
            $dynamic->save();
            $dynamic->delete();
            
            return redirect()->route('dynamic.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('dynamic.index')
            ->with('error', 'Data not found');
    }
}
