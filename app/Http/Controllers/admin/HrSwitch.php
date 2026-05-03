<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class HrSwitch extends Controller
{
    public function __construct()
    {
        $this->middleware('auth');
    }

    public function administration(Request $request){
        $userId = auth()->id();
        $user = User::findOrFail($userId);
        $data['permissions'] = $user->getAllPermissions();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('Admin/HrAdmin',$data);
        }
    }
}
