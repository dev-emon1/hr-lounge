<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\admin\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\admin\Attachment;
use App\Models\admin\Blood;
use App\Models\admin\City;
use App\Models\admin\CompanyDefinition;
use App\Models\admin\CompanyHierarchy;
use App\Models\admin\Cost;
use App\Models\admin\Country;
use App\Models\admin\Ctitle;
use App\Models\admin\Currency;
use App\Models\admin\Designation;
use App\Models\admin\Education;
use App\Models\admin\Emcategory;
use App\Models\admin\Emtype;
use App\Models\admin\Exam;
use App\Models\admin\Gender;
use App\Models\admin\Location;
use App\Models\admin\Marital;
use App\Models\admin\Nationality;
use App\Models\admin\Relation;
use App\Models\admin\Religion;
use App\Models\admin\Salarygrade;
use App\Models\admin\Salutation;
use App\Models\admin\State;
use App\Models\admin\SubLocation;
use App\Models\attendance\Shift;
use App\Models\User;

class SelfServiceController extends Controller
{
    public function index(Request $request)
    {
        $data['employees'] = Employee::get();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('SelfService/SelfDashboard',$data);
        }
    }
    public function myprofile(Request $request)
    {
        $data['employee'] = Employee::where('user_id', Auth::id())->first();
        $data['countries'] = Country::select('id', 'name')->get()->toArray();
        $data['states'] = State::select('id', 'country_id', 'name')->get()->toArray();
        $data['cities'] = City::select('id', 'country_id', 'state_id', 'name')->get()->toArray();
        $data['companies'] = CompanyHierarchy::select('id', 'company_definition_id', 'hierarchy_name')->get();
        $data['designations'] = Designation::select('id', 'name')->get();
        // dd($employee);

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('SelfService/Profile',$data);
        }
    } 
    public function editprofile(Request $request)
    {
        $data['users'] = User::all();
        $data['employees'] = Employee::get();
        $data['salutations'] = Salutation::select('id', 'name')->get();
        $data['religions'] = Religion::select('id', 'name')->get();
        $data['genders'] = Gender::select('id', 'name')->get();
        $data['attachments'] = Attachment::select('id', 'name')->get();
        $data['bloods'] = Blood::select('id', 'name')->get();
        $data['maritals'] = Marital::select('id', 'name')->get();
        $data['nationalities'] = Nationality::select('id', 'name')->get();
        $data['educations'] = Education::select('id', 'name')->get();
        $data['exams'] = Exam::select('id', 'name')->get();
        $data['relations'] = Relation::select('id', 'name')->get();
        $data['definitions'] = CompanyDefinition::select('id', 'label_name')->get();
        $data['companies'] = CompanyHierarchy::select('id', 'company_definition_id', 'hierarchy_name', 'abbreviation')->get();
        $data['emtypes'] = Emtype::select('id', 'name')->get();
        $data['emcategories'] = Emcategory::select('id', 'name')->get();
        $data['salarygrades'] = Salarygrade::select('id', 'name')->get();
        $data['ctitles'] = Ctitle::select('id', 'name')->get();
        $data['designations'] = Designation::select('id', 'name')->get();
        $data['costs'] = Cost::select('id', 'cost_name')->get();
        $data['locations'] = Location::select('id', 'location_name')->get();
        $data['subLocations'] = SubLocation::select('id', 'name', 'location_id')->get();
        $data['shifts'] = Shift::select('id', 'shift_name')->get();

        $data['countries'] = Country::select('id', 'name')->get()->toArray();
        $data['states'] = State::select('id', 'country_id', 'name')->get()->toArray();
        $data['cities'] = City::select('id', 'country_id', 'state_id', 'name')->get()->toArray();
        $data['currencies'] = Currency::select('id', 'name', 'code', 'symbol')->get()->toArray();

        $data['relations'] = Relation::select('id', 'name')->get()->toArray();

        // $data['employee'] = Employee::with(['country', 'state', 'city', 'gender', 'nationality', 'blood', 'salutation', 'religion', 'marital'])->find($employee->id);
        // dd($data['employee']);
        $user = auth()->user();
        $employee = Employee::where('user_id', $user->id)->first();
        $data['employee_id'] = $user && $employee && $user->id === $employee->user_id;
        // dd($employee);

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('SelfService/EditProfile',$data);
        }
    } 
    public function teamProfile(Request $request)
    {
        $data['employees'] = Employee::select('id', 'first_name', 'last_name', 'employee_id','image')->skip(1)->take(PHP_INT_MAX)->get();

        if ($request->is('api/*') || $request->wantsJson())  {
            return response()->json($data);
        } else {
            return Inertia::render('SelfService/TeamProfile',$data);
        }
    }
}
