<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class ApiController extends Controller
{
    
    // Api
    public function cuser()
    {
        $data['users'] = User::get();
        return response()->json($data);
    }
}
