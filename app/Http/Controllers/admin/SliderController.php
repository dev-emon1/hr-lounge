<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\admin\Slider;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class SliderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $data['sliders'] = Slider::select('id', 'title', 'image','description')->where('created_by', auth()->user()->id)
        // ->orWhere('created_by', null)
        ->get();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/ThemeOption/Slider/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/ThemeOption/Slider/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request,Slider $slider)
    {

        $data = $request->all();

        $data['status'] = $request->status ?? 1;
        $data['created_by'] = auth()->user()->id;
        // Handle file upload
        if ($request->hasFile('image')) {
            $rand = rand(10, 100);
            $fileName = time() . $rand . '.' . $request->file('image')->extension();
            $request->file('image')->move(public_path('/images/theme/'), $fileName);
            $data['image'] = $fileName;
        } else {
            unset($data['image']);
        }

        // dd($data);
        $slider->create($data);

        return redirect()->route('slider.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Slider $slider)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Slider $slider)
    {
        $data['slider'] = $slider;
        return Inertia::render('Admin/ThemeOption/Slider/Edit', $data);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Slider $slider)
    {
        $data = $request->all();

        $data['status'] = $request->status ?? 1;
        $data['updated_by'] = auth()->user()->id;
        // Handle file upload
        if ($request->hasFile('image')) {
            $rand = rand(10, 100);
            $fileName = time() . $rand . '.' . $request->file('image')->extension();
            $request->file('image')->move(public_path('/images/theme/'), $fileName);
            $data['image'] = $fileName;
        } else {
            unset($data['image']);
        }

        // dd($data);
        $slider->update($data);

        return redirect()->route('slider.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Slider $slider,$id)
    {
        
        $slider = Slider::find($id);

        if ($slider) {
            $slider->deleted_by = auth()->user()->id;
            $slider->save();
            $slider->delete();
            
            return redirect()->route('slider.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('slider.index')
            ->with('error', 'Data not found');
    }
}


// $imagePaths = [];
// if ($request->hasFile('images')) {
//     foreach ($request->file('images') as $image) {
//         $rand = rand(10, 100);
//         // $fileName = time() . '-' . uniqid() . '.' . $image->getClientOriginalExtension();
//         $fileName = time() . $rand . '.' . $image->extension();
//         $image->move(public_path('images/theme'), $fileName);
//         $imagePaths[] = $fileName;
//     }
//     $data['images'] = json_encode($imagePaths); // Store image paths in the database
// }
