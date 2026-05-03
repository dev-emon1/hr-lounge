<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class GeoCode extends Controller
{
    public function country(Request $request)
    {
        $data['countries'] = DB::table('countries')->select('id', 'name')->get()->toArray();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/GeoCode/Country', $data);
        }
    }
    public function state(Request $request)
    {
        $data['states'] = DB::table('states')->select('id', 'name')->get()->toArray();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/GeoCode/State', $data);
        }
    }
    public function city(Request $request)
    {
        $data['cities'] = DB::table('cities')->select('id', 'name')->get()->toArray();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/GeoCode/City', $data);
        }
    }
}
