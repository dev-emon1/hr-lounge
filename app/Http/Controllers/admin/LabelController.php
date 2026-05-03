<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\admin\Blood;
use App\Models\admin\Label;
use App\Models\Category;
use App\Models\Childcat;
use App\Models\Subcategory;
use App\Models\Subchildcat;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;

class LabelController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $data['categories'] = Category::get();
        $data['subcategories'] = Subcategory::get();
        $data['childcategories'] = Childcat::get();
        $data['subchildcategories'] = Subchildcat::get();


        $data['columns'] = Schema::getColumnListing((new Blood)->getTable());


        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ComonControl/Lavel/Index', $data);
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
    public function store(Request $request,Label $label)
    {

        // $label = new Label();
        // $label->cat_id = 1;
        // $label->subcat_id = 2;
        // $label->column_name = [
        //     $request->column_name => $request->mandatory ?? 0,
        // ];
        // $label->add = 'Add';
        // $label->edit = 'Edit';
        // $label->delete = 'Delete';
        // $label->submit = 'Submit';
        // $label->others = 'Others';
        // $label->status = '1';
        // $label->mandatory = '1';
        // $label->mobile = '1';
        // $label->save();


        // return redirect()->route('label.index')
        //     ->withInput()->with('success', 'Update successfully.');

            $validated = $request->validate([
                'data' => 'required|string',
            ]);

            // // Decode the JSON data from the 'data' field
            // $decodedData = json_decode($validated['data'], true);
             // Test with static JSON data
            // $staticJsonData = '{"column_name": {"0": "Name"}, "status": {"0": true}, "mandatory": {"0": false}, "mobile": {"0": true}}';

            // // Decode the static JSON data
            // $decodedData = json_decode($staticJsonData, true);

            // Debug the decoded data to ensure it is correct
            // dd($decodedData);

            // Save data to the database
            // $label = new Label();
            // $label->column_name = json_encode(['column_name']);
            // $label->status = json_encode(['status']);
            // $label->mandatory = json_encode(['mandatory']);
            // $label->mobile = json_encode(['mobile']);
            // $label->save();
            $data = $request->all();
            $data['created_by'] = auth()->user()->id;
            $label->create($data);
            return redirect()->back()->with('success', 'Data saved successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Label $label)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Label $label)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Label $label)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['visibility'] = $request->status ?? 1;
        $data['mandatory'] = $request->status ?? 1;
        $data['mobile'] = $request->status ?? 1;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $label->update($data);

        return redirect()->route('label.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Label $label,$id)
    {
        $label = Label::find($id);

        if ($label) {
            $label->deleted_by = auth()->user()->id;
            $label->save();
            $label->delete();
            
            return redirect()->route('label.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('label.index')
            ->with('error', 'Data not found');
    }
}
