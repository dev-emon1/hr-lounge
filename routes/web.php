<?php

use App\Http\Controllers\admin\companyProfile\CompanyDefinitionController;
use App\Http\Controllers\admin\companyProfile\CompanyHierarchyController;
use App\Http\Controllers\admin\companyProfile\CostController;
use App\Http\Controllers\admin\companyProfile\LocationController;
use App\Http\Controllers\admin\companyProfile\SubLocationController;
use App\Http\Controllers\admin\houseKeepping\AttachmentController;
use App\Http\Controllers\admin\houseKeepping\BloodController;
use App\Http\Controllers\admin\houseKeepping\EducationController;
use App\Http\Controllers\admin\houseKeepping\EmcategoryController;
use App\Http\Controllers\admin\houseKeepping\EmtypeController;
use App\Http\Controllers\admin\houseKeepping\ExamController;
use App\Http\Controllers\admin\houseKeepping\GenderController;
use App\Http\Controllers\admin\houseKeepping\MaritalController;
use App\Http\Controllers\admin\houseKeepping\NonCashController;
use App\Http\Controllers\admin\houseKeepping\RelationController;
use App\Http\Controllers\admin\houseKeepping\ReligionController;
use App\Http\Controllers\admin\houseKeepping\SalutationController;
use App\Http\Controllers\admin\workstructure\CtitleController;
use App\Http\Controllers\admin\workstructure\DesignationController;
use App\Http\Controllers\admin\workstructure\JobDescriptionController;
use App\Http\Controllers\admin\workstructure\SalarygradeController;
use App\Http\Controllers\admin\DynamicController;
use App\Http\Controllers\admin\GeneralController;
use App\Http\Controllers\admin\GeoCode;
use App\Http\Controllers\admin\HelpController;
use App\Http\Controllers\admin\HrSwitch;
use App\Http\Controllers\admin\LabelController;
use App\Http\Controllers\admin\OrgChartController;
use App\Http\Controllers\admin\SelfServiceController;
use App\Http\Controllers\admin\SliderController;
use App\Http\Controllers\admin\UploadController;
use App\Http\Controllers\approval\PipeLineController;
use App\Http\Controllers\approval\UserGroupController;
use App\Http\Controllers\attendance\AttendanceController;
use App\Http\Controllers\attendance\CalendarController;
use App\Http\Controllers\attendance\ShiftBreakController;
use App\Http\Controllers\attendance\ShiftController;
use App\Http\Controllers\attendance\ShiftEmployeeAssign;
use App\Http\Controllers\attendance\ShiftEmployeeController;
use App\Http\Controllers\attendance\ShiftEmployeeRoster;
use App\Http\Controllers\attendance\ShiftGroupController;
use App\Http\Controllers\attendance\ShiftGroupRoster;
use App\Http\Controllers\attendance\ShiftScheduleController;
use App\Http\Controllers\attendance\ZKTecoController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\employee\EmployeeController;
use App\Http\Controllers\employee\ReportHierarchyController;
use App\Http\Controllers\leave\CalendarGroupController;
use App\Http\Controllers\DayTypeController;
use App\Http\Controllers\leave\HolidayCalendarController;
use App\Http\Controllers\leave\HolidayTypeController;
use App\Http\Controllers\leave\LeaveDeductpolicyController;
use App\Http\Controllers\leave\LeaveEntitlementController;
use App\Http\Controllers\leave\LeavePolicyInformationController;
use App\Http\Controllers\leave\LeaveTypeController;
use App\Http\Controllers\leave\LeaveYearController;
use App\Http\Controllers\leave\MaternityLeaveController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ChildcatController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\LangController;
use App\Http\Controllers\leave\LeaveApplicationController;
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
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
 * |--------------------------------------------------------------------------
 * | Web Routes
 * |--------------------------------------------------------------------------
 * |
 * | Here is where you can register web routes for your application. These
 * | routes are loaded by the RouteServiceProvider within a group which
 * | contains the "web" middleware group. Now create something great!
 * |
 */

// Route::get('/', function () {
//     return Inertia::render('Auth/Login', [
//         'canLogin' => Route::has('login'),
//         'canRegister' => Route::has('register'),
//         'laravelVersion' => Application::VERSION,
//         'phpVersion' => PHP_VERSION,
//     ]);
// });
Route::get('/', [AuthenticatedSessionController::class, 'create']);

// password Forget & reset

Route::get('forget-password', [ForgotPasswordController::class, 'showForgetPasswordForm'])->name('forget.password.get');
Route::post('forget-password', [ForgotPasswordController::class, 'submitForgetPasswordForm'])->name('forget.password.post');
Route::get('reset-password/{token}', [ForgotPasswordController::class, 'showResetPasswordForm'])->name('reset.password.get');
Route::post('reset-password', [ForgotPasswordController::class, 'submitResetPasswordForm'])->name('reset.password.post');

Route::get('/dashboard', [HomeController::class, 'index'])->name('dashboard');
// profile manage
Route::get('/profile-manage', [HomeController::class, 'profileUpdateShow'])->name('profile.edit');
Route::put('/profile-manage', [HomeController::class, 'profileUpdate'])->name('profile.update');

Route::get('change-password', [HomeController::class, 'passwordChangeindex'])->name('change.password');
Route::post('change-password', [HomeController::class, 'passwordChangeStore'])->name('change.passwordupdate');

Route::resource('roles', RoleController::class);
Route::get('/roletrash', [RoleController::class, 'trash'])->name('roles.trash');
Route::patch('role/{id}/restore', [RoleController::class, 'restore'])->name('roles.restore');
Route::delete('role/{id}/delete', [RoleController::class, 'delete'])->name('roles.delete');

Route::resource('users', UserController::class);
Route::get('/usertrash', [UserController::class, 'usertrash'])->name('users.trash');
Route::patch('user/{id}/restore', [UserController::class, 'restore'])->name('users.restore');
Route::delete('user/{id}/delete', [UserController::class, 'delete'])->name('users.delete');
Route::put('/changeStatus/{id}', [UserController::class, 'changeStatus'])->name('changeStatus');
Route::get('/mark-as-read', [UserController::class, 'markAsRead'])->name('mark-as-read');

Route::resource('permissions', PermissionController::class);
Route::get('/pertrash', [PermissionController::class, 'pertrash'])->name('permissions.trash');
Route::patch('permissions/{id}/restore', [PermissionController::class, 'restore'])->name('permissions.restore');
Route::delete('permissions/{id}/delete', [PermissionController::class, 'delete'])->name('permissions.delete');

// Route::get('/category', [CategoryController::class, 'index'])->name('category.index');

Route::resource('package', PackageController::class);
Route::get('/pkgtrash', [PackageController::class, 'pkgtrash'])->name('package.trash');
Route::patch('package/{id}/restore', [PackageController::class, 'restore'])->name('package.restore');
Route::delete('package/{id}/delete', [PackageController::class, 'delete'])->name('package.delete');

Route::get('lang/change', [LangController::class, 'change'])->name('change.lang');

require __DIR__ . '/auth.php';
Route::get('attendance/absent-employee', [AttendanceController::class, 'getAbsentEmployees'])->name('absent.employees');
Route::group(['middleware' => ['auth']], function () {
    // Menu Pages
    Route::get('company-profile', [MenuController::class, 'companyProfile'])->name('company.profile');
    Route::get('housekeeping', [MenuController::class, 'houseKeeping'])->name('housekeeping');
    Route::get('work-structure', [MenuController::class, 'workStructure'])->name('work.structure');

    // Theme Option
    // general
    Route::resource('general', GeneralController::class);
    // slider
    Route::resource('slider', SliderController::class);
    // Administration
    Route::get('administration', [HrSwitch::class, 'administration'])->name('hradmin');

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

    // marit
    Route::resource('marital', MaritalController::class);
    // Religion
    Route::resource('religion', ReligionController::class);
    // salutation
    Route::resource('salutation', SalutationController::class);
    Route::patch('salutation/{id}/restore', [SalutationController::class, 'restore'])->name('salutation.restore');
    Route::get('salutation-trash', [SalutationController::class, 'trash'])->name('salutation.trash');
    Route::delete('salutation/{id}/delete', [SalutationController::class, 'delete'])->name('salutation.delete');
    // relation
    Route::resource('relation', RelationController::class);
    Route::patch('relation/{id}/restore', [RelationController::class, 'restore'])->name('relation.restore');
    Route::get('relation-trash', [RelationController::class, 'trash'])->name('relation.trash');
    Route::delete('relation/{id}/delete', [RelationController::class, 'delete'])->name('relation.delete');

    // education
    Route::resource('education', EducationController::class);
    Route::patch('education/{id}/restore', [EducationController::class, 'restore'])->name('education.restore');
    Route::get('education-trash', [EducationController::class, 'trash'])->name('education.trash');
    Route::delete('education/{id}/delete', [EducationController::class, 'delete'])->name('education.delete');
    // exam
    Route::resource('exam', ExamController::class);
    Route::patch('exam/{id}/restore', [ExamController::class, 'restore'])->name('exam.restore');
    Route::get('exam-trash', [ExamController::class, 'trash'])->name('exam.trash');
    Route::delete('exam/{id}/delete', [ExamController::class, 'delete'])->name('exam.delete');
    // nonCash
    Route::resource('nonCash', NonCashController::class);
    Route::patch('nonCash/{id}/restore', [NonCashController::class, 'restore'])->name('nonCash.restore');
    Route::get('nonCash-trash', [NonCashController::class, 'trash'])->name('nonCash.trash');
    Route::delete('nonCash/{id}/delete', [NonCashController::class, 'delete'])->name('nonCash.delete');
    // designation
    Route::resource('designation', DesignationController::class);
    Route::patch('designation/{id}/restore', [DesignationController::class, 'restore'])->name('designation.restore');
    Route::get('designation-trash', [DesignationController::class, 'trash'])->name('designation.trash');
    Route::delete('designation/{id}/delete', [DesignationController::class, 'delete'])->name('designation.delete');
    // emtype
    Route::resource('emtype', EmtypeController::class);
    Route::patch('emtype/{id}/restore', [EmtypeController::class, 'restore'])->name('emtype.restore');
    Route::get('emtype-trash', [EmtypeController::class, 'trash'])->name('emtype.trash');
    Route::delete('emtype/{id}/delete', [EmtypeController::class, 'delete'])->name('emtype.delete');
    // emcategory
    Route::resource('emcategory', EmcategoryController::class);
    Route::patch('emcategory/{id}/restore', [EmcategoryController::class, 'restore'])->name('emcategory.restore');
    Route::get('emcategory-trash', [EmcategoryController::class, 'trash'])->name('emcategory.trash');
    Route::delete('emcategory/{id}/delete', [EmcategoryController::class, 'delete'])->name('emcategory.delete');
    //  salarygrade
    Route::resource('salarygrade', SalarygradeController::class);
    Route::patch('salarygrade/{id}/restore', [SalarygradeController::class, 'restore'])->name('salarygrade.restore');
    Route::get('salarygrade-trash', [SalarygradeController::class, 'trash'])->name('salarygrade.trash');
    Route::delete('salarygrade/{id}/delete', [SalarygradeController::class, 'delete'])->name('salarygrade.delete');
    //  ctitle
    Route::resource('ctitle', CtitleController::class);
    Route::patch('ctitle/{id}/restore', [CtitleController::class, 'restore'])->name('ctitle.restore');
    Route::get('ctitle-trash', [CtitleController::class, 'trash'])->name('ctitle.trash');
    Route::delete('ctitle/{id}/delete', [CtitleController::class, 'delete'])->name('ctitle.delete');
    // jobDescription
    Route::resource('jobDescription', JobDescriptionController::class);
    Route::patch('jobDescription/{id}/restore', [JobDescriptionController::class, 'restore'])->name('jobDescription.restore');
    Route::get('jobDescription-trash', [JobDescriptionController::class, 'trash'])->name('jobDescription.trash');
    Route::delete('jobDescription/{id}/delete', [JobDescriptionController::class, 'delete'])->name('jobDescription.delete');
    // attachment
    Route::resource('attachment', AttachmentController::class);
    Route::patch('attachment/{id}/restore', [AttachmentController::class, 'restore'])->name('attachment.restore');
    Route::get('attachment-trash', [AttachmentController::class, 'trash'])->name('attachment.trash');
    Route::delete('attachment/{id}/delete', [AttachmentController::class, 'delete'])->name('attachment.delete');
    //  upload
    Route::resource('upload', UploadController::class);
    //  dynamic
    Route::resource('dynamic', DynamicController::class);

    Route::controller(UserController::class)->group(function () {
        Route::get('user', 'demo')->name('user.index');
        Route::get('users-export', 'export')->name('users.export');
        Route::post('users-import', 'import')->name('users.import');
    });

    // GeoCode
    Route::get('country', [GeoCode::class, 'country'])->name('country');
    Route::get('state', [GeoCode::class, 'state'])->name('state');
    Route::get('city', [GeoCode::class, 'city'])->name('city');

    // Label Configaration
    Route::get('label', [LabelController::class, 'index'])->name('label.index');
    Route::post('label/store', [LabelController::class, 'store'])->name('label.store');

    // Employee Module
    // employee information
    Route::resource('employee', EmployeeController::class);
    Route::patch('employee/{id}/restore', [EmployeeController::class, 'restore'])->name('employee.restore');
    Route::get('employee-trash', [EmployeeController::class, 'trash'])->name('employee.trash');
    Route::delete('employee/{id}/delete', [EmployeeController::class, 'delete'])->name('employee.delete');
    Route::get('employee/{id}/self', [EmployeeController::class, 'self'])->name('employee.self');
    Route::put('/changeStatus/{id}', [EmployeeController::class, 'changeStatus'])->name('changeStatus');
    Route::get('/employee/{id}/download-pdf', [EmployeeController::class, 'employeeData'])->name('employee.download-pdf');
    Route::get('/employeedata/{id}/download-pdf', [EmployeeController::class, 'employeeData'])->name('employee.download-pdf');
    // Route::get('/employeedata/{id}', [EmployeeController::class, 'employeeData'])->name('employee.employeeData');

    // Organization Chart
    Route::resource('orgchart', OrgChartController::class);
    Route::resource('reporting', ReportHierarchyController::class);
    Route::get('reporting-hierarchy', [ReportHierarchyController::class, 'reporting'])->name('reporting.hierarchy');
    Route::any('reporting-submit', [ReportHierarchyController::class, 'reportingSubmit'])->name('reporting.submit');

    // Attendance
    Route::resource('attendance', AttendanceController::class);
    Route::get('shiftPolicy', [AttendanceController::class, 'shiftPolicy'])->name('checkout');
    Route::get('menualCheckin', [AttendanceController::class, 'menualCheckin'])->name('menualCheckin');
    Route::get('view_my_attendance', [AttendanceController::class, 'viewMyAttendance'])->name('view_my_attendance');
    Route::get('my_attendance', [AttendanceController::class, 'myAttendance'])->name('my_attendance');
    Route::post('mymanual', [AttendanceController::class, 'mymanual'])->name('mymanual.store');
    Route::get('my_team_attendance', [AttendanceController::class, 'myTeamAttendance'])->name('my_team_attendance');
    Route::get('adjust_attendance', [AttendanceController::class, 'adjustAttendance'])->name('adjust_attendance');
    Route::get('absent_employee', [AttendanceController::class, 'getAbsentEmployees'])->name('absentEmployee');



    Route::post('/attendance/missing', [AttendanceController::class, 'missing'])->name('attendance.missing');
    Route::get('validationLeave', [AttendanceController::class, 'weekend'])->name('weekends');
    Route::post('validationLeave/store', [AttendanceController::class, 'storeWeekend'])->name('storeweekend');

    Route::get('calendar', [CalendarController::class, 'calendar'])->name('calendar');
    Route::post('/calendar/save', [CalendarController::class, 'saveSelectedDays'])->name('calendar.save');
    // Shif
    Route::resource('shift', ShiftController::class);
    Route::patch('shift/{id}/restore', [ShiftController::class, 'restore'])->name('shift.restore');
    Route::get('shift-trash', [ShiftController::class, 'trash'])->name('shift.trash');
    Route::delete('shift/{id}/delete', [ShiftController::class, 'delete'])->name('shift.delete');

    // Shift-Group
    Route::resource('shift-group', ShiftGroupController::class);
    Route::patch('shift-group/{id}/restore', [ShiftGroupController::class, 'restore'])->name('shift-group.restore');
    Route::get('shift-group-trash', [ShiftGroupController::class, 'trash'])->name('shift-group.trash');
    Route::delete('shift-group/{id}/delete', [ShiftGroupController::class, 'delete'])->name('shift-group.delete');

    // Shift Break
    Route::resource('shift-break', ShiftBreakController::class);
    Route::patch('shift-break/{id}/restore', [ShiftBreakController::class, 'restore'])->name('shift-break.restore');
    Route::get('shift-break-trash', [ShiftBreakController::class, 'trash'])->name('shift-break.trash');
    Route::delete('shift-break/{id}/delete', [ShiftBreakController::class, 'delete'])->name('shift-break.delete');

    // Shift Group Employee
    Route::resource('shift-employee', ShiftEmployeeController::class);
    Route::patch('shift-employee/{id}/restore', [ShiftEmployeeController::class, 'restore'])->name('shift-employee.restore');
    Route::get('shift-employee-trash', [ShiftEmployeeController::class, 'trash'])->name('shift-employee.trash');
    Route::delete('shift-employee/{id}/delete', [ShiftEmployeeController::class, 'delete'])->name('shift-employee.delete');

    // Shift Employee Assign
    Route::resource('shift-emp-roster', ShiftEmployeeAssign::class);
    Route::post('shift-emp-roster/move', [ShiftEmployeeAssign::class, 'move'])->name('shift-emp-roster.move');

    // Leave year
    Route::resource('leaveYear', LeaveYearController::class);
    Route::patch('leave/{id}/restore', [LeaveYearController::class, 'restore'])->name('leave.restore');
    Route::get('leaveYear-trash', [LeaveYearController::class, 'trash'])->name('leaveYear.trash');
    // Route::delete('leave/{id}/delete', [LeaveController::class, 'delete'])->name('leave.delete');

    // Day Type
    Route::resource('dayTypes', DayTypeController::class);
    Route::patch('dayTypes/{id}/restore', [DayTypeController::class, 'restore'])->name('dayTypes.restore');
    Route::get('dayTypes-trash', [DayTypeController::class, 'trash'])->name('dayTypes.trash');
    Route::put('dayType/changeStatus/{id}', [DayTypeController::class, 'changeStatus'])->name('dayType.changeStatus');
    // Route::delete('dayType/{id}/delete', [DayTypeController::class, 'delete'])->name('dayType.delete');

    // Holiday Type
    Route::resource('holidayType', HolidayTypeController::class);
    Route::patch('holidayType/{id}/restore', [HolidayTypeController::class, 'restore'])->name('holidayType.restore');
    Route::get('holidayType-trash', [HolidayTypeController::class, 'trash'])->name('holidayType.trash');
    // Route::delete('dayType/{id}/delete', [HolidayTypeController::class, 'delete'])->name('dayType.delete');

    // Calendar Group
    Route::resource('calendarGroups', CalendarGroupController::class);
    Route::patch('calendarGroups/{id}/restore', [CalendarGroupController::class, 'restore'])->name('calendarGroups.restore');
    Route::get('calendarGroups-trash', [CalendarGroupController::class, 'trash'])->name('calendarGroups.trash');
    // Route::delete('dayType/{id}/delete', [DayTypeController::class, 'delete'])->name('calendarGroups.delete');

    // Leave
    Route::get('HCalendar', [HolidayCalendarController::class, 'index'])->name('HCalendar.index');
    Route::post('HCalendar/store', [HolidayCalendarController::class, 'store'])->name('HCalendar.store');
    Route::put('/holiday-calendar/update', [HolidayCalendarController::class, 'update'])->name('HCalendar.update');
    // Route::patch('leave/{id}/restore', [LeaveController::class,'restore'])->name('leave.restore');
    // Route::get('leave-trash', [LeaveController::class, 'trash'])->name('leave.trash');
    // Route::delete('leave/{id}/delete', [LeaveController::class, 'delete'])->name('leave.delete');

    // Leave Policy
    // Route::resource('leavePolicy', LeavePolicyInformationController::class);
    Route::get('leavePolicy', [LeavePolicyInformationController::class, 'create'])->name('leavePolicy.create');
    Route::post('leavePolicy', [LeavePolicyInformationController::class, 'store'])->name('leavePolicy.store');
    Route::put('/leave-policy/{leavePolicy}/{leaveType}', [LeavePolicyInformationController::class, 'update'])->name('leavePolicy.update');
    Route::patch('leavePolicy/{id}/restore', [LeavePolicyInformationController::class, 'restore'])->name('leavePolicy.restore');
    Route::get('leavePolicy-trash', [LeavePolicyInformationController::class, 'trash'])->name('leavePolicy.trash');
    // Route::delete('leavePolicy/{id}/delete', [LeavePolicyController::class, 'delete'])->name('leavePolicy.delete');


    // // Leave Type
    // Route::resource('leaveType', LeaveTypeController::class);
    // Route::patch('leaveType/{id}/restore', [LeaveTypeController::class,'restore'])->name('leaveType.restore');
    // Route::get('leaveType-trash', [LeaveTypeController::class, 'trash'])->name('leaveType.trash');
    // Route::delete('leaveType/{id}/delete', [LeaveTypeController::class, 'delete'])->name('leaveType.delete');

    // Leave Deduction Policy
    Route::resource('leaveDeduct', LeaveDeductpolicyController::class);
    Route::patch('leaveDeduct/{id}/restore', [LeaveDeductpolicyController::class, 'restore'])->name('leaveDeduct.restore');
    Route::get('leaveDeduct-trash', [LeaveDeductpolicyController::class, 'trash'])->name('leaveDeduct.trash');
    // Route::delete('leaveDeduct/{id}/delete', [LeaveDeductpolicyController::class, 'delete'])->name('leaveDeduct.delete');

    Route::get('leaveEntitlements', [LeaveEntitlementController::class, 'index'])->name('leaveEntitlement.index');
    Route::get('leaveEntitlement/create', [LeaveEntitlementController::class, 'create'])->name('leaveEntitlement.create');
    Route::post('leaveEntitlement/store', [LeaveEntitlementController::class, 'store'])->name('leaveEntitlement.store');

    // Maternity Leave Policy
    Route::resource('maternity', MaternityLeaveController::class);
    Route::patch('maternity/{id}/restore', [MaternityLeaveController::class, 'restore'])->name('maternity.restore');
    Route::get('maternity-trash', [MaternityLeaveController::class, 'trash'])->name('maternity.trash');

    // Leave Deduction Policy
    Route::resource('leaveApplication', LeaveApplicationController::class);
    // Route::patch('leaveDeduct/{id}/restore', [LeaveDeductpolicyController::class, 'restore'])->name('leaveDeduct.restore');
    // Route::get('leaveDeduct-trash', [LeaveDeductpolicyController::class, 'trash'])->name('leaveDeduct.trash');

    // Leave Request
    // Route::resource('leaveRequest', LeaveRequestController::class);
    // Route::patch('leaveRequest/{id}/restore', [LeaveRequestController::class,'restore'])->name('leaveRequest.restore');
    // Route::get('leaveRequest-trash', [LeaveRequestController::class, 'trash'])->name('leaveRequest.trash');
    Route::resource('user_groups', UserGroupController::class);
    Route::resource('pipelines', PipeLineController::class);
    // ==================================Self Service=======================//
    Route::get('self-service', [SelfServiceController::class, 'index'])->name('self_service');
    Route::get('my_profile', [SelfServiceController::class, 'myprofile'])->name('my_profile');
    Route::get('edit_profile', [SelfServiceController::class, 'editprofile'])->name('edit_profile');
    Route::get('team_profile', [SelfServiceController::class, 'teamProfile'])->name('team_profile');

    // Route::get('/attendance', [ZKTecoController::class, 'fetchAttendance']);

    Route::get('Schedules', [ShiftScheduleController::class, 'index'])->name('schedules.index');
    Route::get('Schedule', [ShiftScheduleController::class, 'ShiftSchedule'])->name('Schedule');
    Route::post('Set', [ShiftScheduleController::class, 'saveSchedule'])->name('saveSchedule');

    Route::get('/currency', function () {
        return view('currency',);
    });
});
