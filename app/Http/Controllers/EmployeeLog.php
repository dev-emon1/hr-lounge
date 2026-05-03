<?php

namespace App\Http\Controllers;

use App\Models\admin\Employee;
use App\Models\EmployeeLog as ModelsEmployeeLog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EmployeeLog extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // $data['categories'] = Category::get();
        // return Inertia::render('Lifecycle/EmployeeLog', $data);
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
    public function show(string $id,Employee $employee)
    {
        $logs = ModelsEmployeeLog::where('employee_id', $employee->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Lifecycle/Show', [
            'employee' => $employee,
            'logs' => $logs,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id, Employee $employee)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:employees,email,' . $employee->id,
            'phone' => 'nullable|string',
        ]);

        $oldData = $employee->getOriginal();
        $employee->update($data);

        $changes = array_diff_assoc($data, $oldData);

        if (!empty($changes)) {
            ModelsEmployeeLog::create([
                'employee_id' => $employee->id,
                'action' => 'updated',
                'changes' => $changes,
                'performed_by' => auth()->id(),
            ]);
        }

        return redirect()->back()->with('success', 'Employee updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
