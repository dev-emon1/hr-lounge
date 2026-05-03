<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\admin\Attachment;
use App\Models\admin\Upload;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class UploadController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $uploads = Upload::with('attachment')->where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();

        // Decode the JSON encoded files for each upload
        $uploads->each(function($upload) {
            $upload->files = json_decode($upload->files, true);
        });

        $data['uploads'] = $uploads->toArray();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/Upload/Index', $data);
        }
    }


    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $data['attachments'] = Attachment::get();
        return Inertia::render('Admin/Upload/Create', $data);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request,Upload $upload)
    {
        $data = $request->all();
        $data['status'] = $request->status ?? 1;
        $data['created_by'] = auth()->user()->id;
        if ($request->hasFile('files')) {
            $fileNames = [];
            foreach ($request->file('files') as $file) {
                $rand = rand(10, 100);
                $fileName = time() . $rand . '.' . $file->extension();
                $file->move(public_path('/images/attachment/'), $fileName);
                $fileNames[] = $fileName;
            }
            $data['files'] = json_encode($fileNames);
        } else {
            unset($data['files']);
        }

        $upload->create($data);

        return redirect()->route('upload.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Upload $upload)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Upload $upload)
    {
        $data['upload'] = $upload;
        $data['attachments'] = Attachment::get();
        return Inertia::render('Admin/Upload/Edit', $data);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Upload $upload)
    {
        $data = $request->all();

        $data['status'] = $request->status ?? 1;
        $data['updated_by'] = auth()->user()->id;
        // Handle file upload
        if ($request->hasFile('files')) {
            $fileNames = [];
            foreach ($request->file('files') as $file) {
                $rand = rand(10, 100);
                $fileName = time() . $rand . '.' . $file->extension();
                $file->move(public_path('/images/attachment/'), $fileName);
                $fileNames[] = $fileName;
            }
            $data['files'] = json_encode($fileNames);
        } else {
            unset($data['files']);
        }


        // dd($data);
        $upload->update($data);

        return redirect()->route('upload.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Upload $upload,$id)
    {
       
        $upload = Upload::find($id);

        if ($upload) {
            $upload->deleted_by = auth()->user()->id;
            $upload->save();
            $upload->delete();
            
            return redirect()->route('upload.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('upload.index')
            ->with('error', 'Data not found');
    }
}
