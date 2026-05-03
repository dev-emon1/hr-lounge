<?php

namespace App\Http\Middleware;

use App\Models\admin\City;
use App\Models\admin\Country;
use App\Models\admin\Currency;
use App\Models\admin\Employee;
use App\Models\admin\State;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

class ShareGlobalData
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Get the authenticated user
        if ($user = $request->user()) {

            $countries = [];
            $currencies = [];
            $states = [];
            $cities = [];
            $user = Auth::user();
            if ($request->routeIs('')) {
                $countries = Country::select('id', 'name')->get()->toArray();
                $currencies = Currency::select('id', 'name', 'code', 'symbol')->get()->toArray();
            }
            if ($request->routeIs('')) {
                $states = State::select('id', 'country_id', 'name')->get()->toArray();
                $cities = City::select('id', 'country_id', 'state_id', 'name')->get()->toArray();
            }

            $employee = $user ? Employee::where('created_by', $user['id'])->first() : null;
            $employee_id = $user && $employee ? $employee->user_id === $user['id'] : null;
            // dd($employee);
            // Share the data globally via Inertia
            Inertia::share([
                'employee' => $employee,
                'employee_id' => $employee_id,
                'countries' => $countries,
                'currencies' => $currencies,
                'states' => $states,
                'cities' => $cities,
            ]);
        }

        return $next($request);
    }

}
