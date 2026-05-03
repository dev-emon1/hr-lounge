<?php

namespace App\Http\Middleware;

use App\Models\EmployeeLog;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class LogEmployeeChanges
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        return $next($request);
        if ($request->isMethod('PUT') || $request->isMethod('PATCH')) {
            $employee = $request->route('employee');
            $changes = $employee->getChanges();

            if (!empty($changes)) {
                EmployeeLog::create([
                    'employee_id' => $employee->id,
                    'action' => 'updated',
                    'changes' => $changes,
                    'performed_by' => auth()->id(),
                ]);
            }
        }
        return $response;
    }
}
