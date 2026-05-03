<?php

namespace App\Http\Controllers\admin\houseKeepping;

use App\Http\Controllers\Controller;
use App\Models\admin\Attachment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AttachmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Attachment Type-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Attachment Type-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Attachment Type-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Attachment Type-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $data['attachments'] = Attachment::where('created_by', auth()->user()->id)
        ->orWhere('created_by', null)
        ->get();

        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HouseKeeping/Attachment/Index', $data);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json();
        } else {
        return Inertia::render('Admin/HouseKeeping/Attachment/Create');
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Attachment $attachment)
    {
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $attachment->create($data);

        return redirect()->route('attachment.index')
            ->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Attachment $attachment)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Attachment $attachment, Request $request)
    {
        $data['attachment'] = $attachment;
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
        return Inertia::render('Admin/HouseKeeping/Attachment/Edit', $data);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Attachment $attachment)
    {
        $data = $request->all();
        $data['updated_by'] = auth()->user()->id;
        $data['status'] = $request->status ?? 1;

        // dd($data);
        $attachment->update($data);

        return redirect()->route('attachment.index')
            ->withInput()->with('success', 'Update successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Attachment $attachment)
    {
        if ($attachment) {
            $attachment->deleted_by = auth()->user()->id;
            $attachment->save();
            $attachment->delete();
            
            return redirect()->route('attachment.index')
                ->with('success', 'Data Trashted Successfully');
        }    

        return redirect()->route('attachment.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['attachments'] = Attachment::onlyTrashed()->latest()->get();
        return Inertia::render('Admin/HouseKeeping/Attachment/Trash', $data);
    }
    public function restore($id)
    {
        $attachment = Attachment::onlyTrashed()->find($id);
        $attachment->restore();
        return redirect()->route('attachment.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $attachment = Attachment::onlyTrashed()->find($id);
        $attachment->forceDelete();
        return redirect()->route('attachment.trash')->with('success', 'Data Deleted Successfully');
    }
}
