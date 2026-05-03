<?php

namespace App\Console;

use App\Services\ZKTService;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Console\Kernel as ConsoleKernel;

class Kernel extends ConsoleKernel
{
    /**
     * Define the application's command schedule.
     */
    // In your console kernel
    protected function schedule(Schedule $schedule)
    {
        $schedule->call(function () {
            app(ZKTService::class)->fetchAttendanceData();
        })->everyMinute();  // Adjust as needed
    }
    /**
     * Register the commands for the application.
     */
    protected function commands(): void
    {
        $this->load(__DIR__ . '/Commands');

        require base_path('routes/console.php');
    }
}
