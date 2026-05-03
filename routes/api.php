<?php

use App\Http\Controllers\admin\houseKeepping\AttachmentController;
use App\Http\Controllers\admin\houseKeepping\BloodController;
use App\Http\Controllers\admin\companyProfile\CompanyDefinitionController;
use App\Http\Controllers\admin\companyProfile\CompanyHierarchyController;
use App\Http\Controllers\admin\companyProfile\CostController;
use App\Http\Controllers\admin\workstructure\CtitleController;
use App\Http\Controllers\admin\workstructure\DesignationController;
use App\Http\Controllers\admin\DynamicController;
use App\Http\Controllers\admin\houseKeepping\EducationController;
use App\Http\Controllers\admin\houseKeepping\EmcategoryController;
use App\Http\Controllers\employee\EmployeeController;
use App\Http\Controllers\admin\houseKeepping\EmtypeController;
use App\Http\Controllers\admin\houseKeepping\ExamController;
use App\Http\Controllers\admin\houseKeepping\GenderController;
use App\Http\Controllers\admin\GeneralController;
use App\Http\Controllers\admin\GeoCode;
use App\Http\Controllers\admin\HelpController;
use App\Http\Controllers\admin\HrSwitch;
use App\Http\Controllers\admin\workstructure\JobDescriptionController;
use App\Http\Controllers\admin\LabelController;
use App\Http\Controllers\admin\companyProfile\LocationController;
use App\Http\Controllers\admin\houseKeepping\MaritalController;
use App\Http\Controllers\admin\houseKeepping\NonCashController;
use App\Http\Controllers\admin\OrgChartController;
use App\Http\Controllers\admin\houseKeepping\RelationController;
use App\Http\Controllers\admin\houseKeepping\ReligionController;
use App\Http\Controllers\employee\ReportHierarchyController;
use App\Http\Controllers\admin\workstructure\SalarygradeController;
use App\Http\Controllers\admin\houseKeepping\SalutationController;
use App\Http\Controllers\admin\SelfServiceController;
use App\Http\Controllers\admin\SliderController;
use App\Http\Controllers\admin\companyProfile\SubLocationController;
use App\Http\Controllers\admin\UploadController;
use App\Http\Controllers\ApiController;
use App\Http\Controllers\attendance\AttendanceController;
use App\Http\Controllers\attendance\CalendarController;
use App\Http\Controllers\attendance\ShiftBreakController;
use App\Http\Controllers\attendance\ShiftController;
use App\Http\Controllers\attendance\ShiftEmployeeController;
use App\Http\Controllers\attendance\ShiftEmployeeRoster;

use App\Http\Controllers\attendance\ShiftGroupController;
use App\Http\Controllers\attendance\ShiftGroupRoster;
use App\Http\Controllers\attendance\ZKTecoController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ChildcatController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\LangController;
use App\Http\Controllers\MenuController;
use App\Http\Controllers\PackageController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\SubcategoryController;
use App\Http\Controllers\SubchildcatController;
use App\Http\Controllers\UserController;
use App\Models\attendance\Attendance;
use App\Models\attendance\ShiftEmployee;
use Illuminate\Foundation\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
//     return $request->user();
// });

Route::get('cusers', [ApiController::class, 'cuser']);
Route::resource('orgchart', OrgChartController::class);

// Route::middleware('auth')->get('/attendance/absent-employees', [AttendanceController::class, 'getAbsentEmployees']);

Route::middleware('auth:sanctum')->group(function () {
    //Menu Pages
    Route::get('company-profile', [MenuController::class, 'companyProfile'])->name('company.profile');
    Route::get('housekeeping', [MenuController::class, 'houseKeeping'])->name('housekeeping');
    Route::get('work-structure', [MenuController::class, 'workStructure'])->name('work.structure');

    // Theme Option
    // general
    Route::resource('general', GeneralController::class);
    // slider
    Route::resource('slider', SliderController::class);



    // Admin HR Module

    Route::resource('companydef', CompanyDefinitionController::class);
    Route::patch('companydef/{id}/restore', [CompanyDefinitionController::class, 'restore'])->name('companydef.restore');
    Route::get('companydef-trash', [CompanyDefinitionController::class, 'trash'])->name('companydef.trash');
    Route::delete('companydef/{id}/delete', [CompanyDefinitionController::class, 'delete'])->name('companydef.delete');

    Route::resource('companyHierarchy', CompanyHierarchyController::class);
    Route::patch('companyHierarchy/{id}/restore', [CompanyHierarchyController::class, 'restore'])->name('companyHierarchy.restore');
    Route::get('companyHierarchy-trash', [CompanyHierarchyController::class, 'trash'])->name('companyHierarchy.trash');
    Route::delete('companyHierarchy/{id}/delete', [CompanyHierarchyController::class, 'delete'])->name('companyHierarchy.delete');

    // Location / branch

    Route::resource('location', LocationController::class);
    Route::patch('location/{id}/restore', [LocationController::class, 'restore'])->name('location.restore');
    Route::get('location-trash', [LocationController::class, 'trash'])->name('location.trash');
    Route::delete('location/{id}/delete', [LocationController::class, 'delete'])->name('location.delete');

    // Sub Location

    Route::resource('subLocation', SubLocationController::class);
    Route::patch('subLocation/{id}/restore', [SubLocationController::class, 'restore'])->name('subLocation.restore');
    Route::get('subLocation-trash', [SubLocationController::class, 'trash'])->name('subLocation.trash');
    Route::delete('subLocation/{id}/delete', [SubLocationController::class, 'delete'])->name('subLocation.delete');

    // cost center

    Route::resource('cost', CostController::class);
    Route::patch('cost/{id}/restore', [CostController::class, 'restore'])->name('cost.restore');
    Route::get('cost-trash', [CostController::class, 'trash'])->name('cost.trash');
    Route::delete('cost/{id}/delete', [CostController::class, 'delete'])->name('cost.delete');

    // help
    Route::get('helps', [HelpController::class, 'help'])->name('help.all');
    Route::resource('help', HelpController::class);
    Route::patch('help/{id}/restore', [HelpController::class, 'restore'])->name('help.restore');
    Route::get('help-trash', [HelpController::class, 'trash'])->name('help.trash');
    Route::delete('help/{id}/delete', [HelpController::class, 'delete'])->name('help.delete');

    // search

    Route::get('search', [CompanyDefinitionController::class, 'search'])->name('company.search');



    // blood
    Route::resource('blood', BloodController::class);
    Route::patch('blood/{id}/restore', [BloodController::class, 'restore'])->name('blood.restore');
    Route::get('blood-trash', [BloodController::class, 'trash'])->name('blood.trash');
    Route::delete('blood/{id}/delete', [BloodController::class, 'delete'])->name('blood.delete');

    // gender
    Route::resource('gender', GenderController::class);
    Route::patch('gender/{id}/restore', [GenderController::class, 'restore'])->name('gender.restore');
    Route::get('gender-trash', [GenderController::class, 'trash'])->name('gender.trash');
    Route::delete('gender/{id}/delete', [GenderController::class, 'delete'])->name('gender.delete');

    //marit
    Route::resource('marital', MaritalController::class);
    //Religion
    Route::resource('religion', ReligionController::class);
    //salutation
    Route::resource('salutation', SalutationController::class);
    //relation
    Route::resource('relation', RelationController::class);
    //emtype
    Route::resource('emtype', EmtypeController::class);
    //education
    Route::resource('education', EducationController::class);
    //exam
    Route::resource('exam', ExamController::class);
    //nonCash
    Route::resource('nonCash', NonCashController::class);
    //designation
    Route::resource('designation', DesignationController::class);
    //emcategory
    Route::resource('emcategory', EmcategoryController::class);
    //  salarygrade
    Route::resource('salarygrade', SalarygradeController::class);
    //  ctitle
    Route::resource('ctitle', CtitleController::class);
    //jobDescription
    Route::resource('jobDescription', JobDescriptionController::class);
    //  dynamic
    Route::resource('dynamic', DynamicController::class);
});


Route::get('helps', [HelpController::class, 'help'])->name('help.all');
Route::get('/generals', [GeneralController::class, 'index']);
Route::resource('marital', MaritalController::class);


// Employee Module
//employee information
Route::resource('employee', EmployeeController::class);
Route::patch('employee/{id}/restore', [EmployeeController::class, 'restore'])->name('employee.restore');
Route::get('employee-trash', [EmployeeController::class, 'trash'])->name('employee.trash');
Route::delete('employee/{id}/delete', [EmployeeController::class, 'delete'])->name('employee.delete');
Route::get('employee/{employee}/self', [EmployeeController::class, 'self'])->name('employee.self');

// Route::get('/test', function () {
//     return response()->json(['message' => 'Testing basic route']);
// });


Route::get('company_heirarchy', [OrgChartController::class, 'index']);
Route::get('reporting_heirarchy', [ReportHierarchyController::class, 'reporting']);


Route::post('/calendar/save', [CalendarController::class, 'saveSelectedDays']);

