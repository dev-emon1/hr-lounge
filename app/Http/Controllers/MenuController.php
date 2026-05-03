<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class MenuController extends Controller
{
    public function companyProfile(){
        return Inertia::render('Admin/ComProfile/CompanyProfile');
    }
    public function houseKeeping(){
        return Inertia::render('Admin/HouseKeeping/HouseKeeping');
    }
    public function workStructure(){
        return Inertia::render('Admin/WorkStructure/WorkStr');
    }
}
