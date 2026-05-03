<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\admin\Help;
use App\Http\Requests\StoreHelpRequest;
use App\Http\Requests\UpdateHelpRequest;
use App\Models\Category;
use App\Models\Childcat;
use App\Models\Subcategory;
use App\Models\Subchildcat;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class HelpController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $data['helps'] = Help::get();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Help/Index', $data);
        }
    }
    public function help()
    {
        $data= Help::all();
        return response()->json($data);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $data['user'] = auth()->user();
        $data['cats'] = Category::select('id', 'cat_name')->get();
        $data['subcats'] = Subcategory::select('id','cat_id','sub_cat_name')->get();
        $data['childcat'] = Childcat::select('id','subcat_id','child_cat_name')->get();
        $data['subchildcat'] = Subchildcat::select('id','childcat_id','sub_child_cat_name')->get();

        return Inertia::render('Help/Create', $data);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreHelpRequest $request, Help $help)
    {
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;
        $help->create($data);

        return redirect()->route('help.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Help $help)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, Help $help)
    {
        $data['help'] = $help;
        $data['user'] = auth()->user();
        $data['cats'] = Category::select('id', 'cat_name')->get();
        $data['subcats'] = Subcategory::select('id','cat_id','sub_cat_name')->get();
        $data['childcat'] = Childcat::select('id','subcat_id','child_cat_name')->get();
        $data['subchildcat'] = Subchildcat::select('id','childcat_id','sub_child_cat_name')->get();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Help/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateHelpRequest $request, Help $help)
    {
        $data = $request->all();
        $data['status'] = $request->status ?? 1;
        $data['updated_by'] = auth()->user()->id;
        $help->update($data);

        return redirect()->route('help.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Help $help,$id)
    {
        // $help->delete();
        // return redirect()->route('help.index')
        //     ->with('success', ' Data Trashted successfully');
        
        $help = Help::find($id);

        if ($help) {
            $help->deleted_by = auth()->user()->id;
            $help->save();
            $help->delete();
            
            return redirect()->route('help.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('help.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['user'] = auth()->user();
        $data['helps'] = Help::latest()->onlyTrashed()->get();
        return Inertia::render('Help/Trash', $data);
    }

    public function restore($id)
    {
        $data = Help::onlyTrashed()->find($id);
        $data->restore();
        return redirect()->route('help.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $data = Help::onlyTrashed()->find($id);
        $data->forceDelete();
        return redirect()->route('help.trash')->with('success', 'Data Deleted Successfully');
    }
}
