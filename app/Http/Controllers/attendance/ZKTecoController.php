<?php

namespace App\Http\Controllers\attendance;

use App\Http\Controllers\Controller;
use App\Models\attendance\Attendance;
use App\Services\ZKTService;
use Illuminate\Http\Request;
use Inertia\Inertia;


class ZKTecoController extends Controller
{
    protected $zktService;

    public function __construct(ZKTService $zktService)
    {
        $this->zktService = $zktService;
    }

    public function syncAttendance()
    {
        $attendanceData = $this->zktService->fetchAttendanceData();

        // Save to the database
        foreach ($attendanceData as $data) {
            // Process and store data (e.g., employee_id, time_in, time_out)
            Attendance::create($data);
        }

        return redirect()->back()->with('status', 'Attendance data synced!');
    }
}
