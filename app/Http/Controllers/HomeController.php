<?php

namespace App\Http\Controllers;

use App\Helpers\LocalizationHelper;
use App\Models\admin\CompanyHierarchy;
use App\Models\admin\Employee;
use App\Models\attendance\Attendance;
use App\Models\attendance\Shift;
use App\Models\User;
use App\Rules\MatchOldPassword;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Request as FacadesRequest;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use HasRoles;

class HomeController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth');
    }

    public function index(Request $request)
    {
        $locale = App::getLocale();
        $translations = __('messages', [], $locale);
        $user = auth()->user();
        $type = $user->type;

        // Data to pass to the view
        $data['translations'] = $translations;
        $data['totalemplyees'] = Employee::where('created_by', $user->id)->count();

        $data['todayattendance'] = Attendance::where('created_by', $user->id)
            ->whereDate('created_at', Carbon::today())
            ->count();

        $todayAttendance = Attendance::where('created_by', $user->id)->whereDate('created_at', now()->toDateString())->pluck('employee_id')->toArray();
        $data['todayabsent'] = Employee::where('created_by', $user->id)->whereNotIn('employee_id', $todayAttendance)->count();

        // dd($todayAttendance);
        // $data['totalworkstation'] = CompanyHierarchy::where('company_definition_id', 3)->count();
        // $data['totaldepartment'] = CompanyHierarchy::where('company_definition_id', 4)->count();
        $data['totalshift'] = Shift::count();

        // Render view based on user type
        $view = match ($type) {
            0 => 'Dashboard',
            1 => 'Admin',
            2 => 'User',
            default => 'Dashboard',
        };

        return Inertia::render($view, $data);
    }

    public function profileUpdateShow()
    {
        $data['user'] = auth()->user();
        return Inertia::render('Profile/ProfileManage', $data);
    }

    public function profileUpdate(Request $request)
    {
        // validation rules

        $request->validate([
            'name' => 'required|min:4|string|max:255',
        ]);
        $data = [
            'name' => $request['name'],
        ];
        if ($request->hasFile('image')) {
            $filename = time() . '.' . $request->image->extension();
            $request->image->move('images/user', $filename);
            $data['image'] = $filename;
        }
        // Update user data
        $user = Auth::user();
        $user->update($data);

        return back()->with('success', 'Profile Updated');
    }

    // password change

    public function passwordChangeindex()
    {
        $data['user'] = Auth::user();
        return Inertia::render('Profile/ChangePassword', $data);
    }

    public function passwordChangeStore(Request $request)
    {
        // dd($request->all());
        $request->validate([
            'current_password' => ['required', new MatchOldPassword],
            'new_password' => ['required'],
            'new_confirm_password' => ['same:new_password'],
        ]);

        User::find(auth()->user()->id)->update(['password' => Hash::make($request->new_password)]);

        // dd('Password chanzge successfully.');
        return back()->with('success', 'Password change successfully.');
    }
}
