<?php

namespace App\Http\Controllers\employee;

use App\Http\Controllers\Controller;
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
use App\Models\admin\Employee;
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
use App\Models\employee\Reporting;
use App\Models\EmployeeLog;
use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class EmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    function __construct()
    {
        $this->middleware(['permission:Employee-Read'], ['only' => ['index', 'show']]);
        $this->middleware(['permission:Employee-Create'], ['only' => ['create', 'store']]);
        $this->middleware(['permission:Employee-Edit'], ['only' => ['edit', 'update']]);
        $this->middleware(['permission:Employee-Delete'], ['only' => ['destroy']]);
    }
    public function index(Request $request)
    {
        $id = auth()->user()->id;
        $data = [
            'users' => User::where('client_id', $id)->select('id', 'name')->get(),
            'company_definitions' => CompanyDefinition::select('id', 'label_name')->get(),
            'company_hierarchies' => CompanyHierarchy::select('id', 'company_definition_id', 'hierarchy_name')->get(),
            'employees' => Employee::where('client_id', $id)->select('id', 'employee_id', 'user_id',  'first_name', 'last_name', 'workstation_details', 'status', 'employee_details')->orderBy('id', 'DESC')->get()->map(function ($employee) {
                $details = json_decode($employee->employee_details, true);
                $employee->date_of_join = $details['date_of_join'] ?? null;
                return $employee;
            }),
        ];
        // dd($data['employees']);
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json($data);
        } else {
            return Inertia::render('Employee/EmInfo/Index', $data);
        }
    }


    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $data['salutations'] = Salutation::get();
        $data['religions'] = Religion::get();
        $data['genders'] = Gender::get();
        $data['attachments'] = Attachment::get();
        $data['bloods'] = Blood::get();
        $data['maritals'] = Marital::get();
        $data['nationalities'] = Nationality::get();
        $data['educations'] = Education::get();
        $data['exams'] = Exam::get();
        $data['companies'] = CompanyHierarchy::get();
        $data['emtypes'] = Emtype::get();
        $data['emcategories'] = Emcategory::get();
        $data['salarygrades'] = Salarygrade::get();
        $data['ctitles'] = Ctitle::all();
        $data['designations'] = Designation::get();
        $data['location'] = Location::get();
        $data['subLocation'] = SubLocation::get();
        $data['relations'] = Relation::get();
        $data['countries'] = DB::table('countries')->select('id', 'name', 'phone_code')->get()->toArray();
        $data['states'] = DB::table('states')->select('id', 'country_id', 'name')->get()->toArray();
        $data['cities'] = DB::table('cities')->select('id', 'country_id', 'state_id', 'name')->get()->toArray();
        return Inertia::render('Employee/EmInfo/Create', $data);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, Employee $employee)
    {
        // dd($request->all());
        $data = $request->all();
        $data['created_by'] = auth()->user()->id;
        // Validate the request data
        $validated = $request->validate([
            'pre_country_id' => 'nullable|integer',
            'pre_state_id' => 'nullable|integer',
            'pre_city_id' => 'nullable|integer',
            'pre_address' => 'nullable|string',
            'per_country_id' => 'nullable|integer',
            'per_state_id' => 'nullable|integer',
            'per_city_id' => 'nullable|integer',
            'per_address' => 'nullable|string',
        ]);

        // Prepare the JSON fields
        $data['present_address'] = json_encode([
            'country_id' => $validated['pre_country_id'],
            'state_id' => $validated['pre_state_id'],
            'city_id' => $validated['pre_city_id'],
            'address' => $validated['pre_address'],
        ]);
        $data['permanent_address'] = json_encode([
            'country_id' => $validated['per_country_id'],
            'state_id' => $validated['per_state_id'],
            'city_id' => $validated['per_city_id'],
            'address' => $validated['per_address'],
        ]);
        $data['personal_contact'] = json_encode([
            'phone_code' => $request->input('phone_code'),
            'contact' => $request->input('contact'),
            'contact2' => $request->input('contact2'),
            'email' => $request->input('email'),
        ]);
        $data['emergency_contact'] = json_encode([
            'contact_name' => $request->input('contact_name'),
            'relation_id' => $request->input('relation_id'),
            'em_email' => $request->input('em_email'),
            'address' => $request->input('address'),
        ]);

        if ($request->hasFile('image')) {
            $filename = time() . '.' . $request->image->extension();
            $request->image->move('images/employee', $filename);
            $data['image'] = $filename;
        }
        if ($request->hasFile('signature')) {
            $filename = time() . '.' . $request->signature->extension();
            $request->signature->move('images/signature', $filename);
            $data['signature'] = $filename;
        }
        // // dd($data);
        $employee->create($data);

        return redirect()->route('employee.index')->withInput()->with('success', 'Create successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Employee $employee)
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
        $data['companies'] = CompanyHierarchy::select('id', 'company_definition_id', 'hierarchy_name')->get();
        $data['emtypes'] = Emtype::select('id', 'name')->get();
        $data['emcategories'] = Emcategory::select('id', 'name')->get();
        $data['salarygrades'] = Salarygrade::select('id', 'name')->get();
        $data['ctitles'] = Ctitle::select('id', 'name')->get();
        $data['designations'] = Designation::select('id', 'name')->get();
        $data['costs'] = Cost::select('id', 'cost_name')->get();
        $data['locations'] = Location::select('id', 'location_name')->get();
        $data['subLocations'] = SubLocation::select('id', 'name', 'location_id')->get();

        $data['countries'] = Country::select('id', 'name')->get()->toArray();
        $data['states'] = State::select('id', 'country_id', 'name')->get()->toArray();
        $data['cities'] = City::select('id', 'country_id', 'state_id', 'name')->get()->toArray();
        $data['currencies'] = Currency::select('id', 'name', 'code', 'symbol')->get()->toArray();

        $data['relations'] = Relation::select('id', 'name')->get()->toArray();

        $data['employee'] = Employee::with(['country', 'state', 'city', 'gender', 'nationality', 'blood', 'salutation', 'religion', 'marital'])->find($employee->id);
        $user = auth()->user();
        $employee = Employee::where('user_id', $user->id)->first();
        $data['employee_id'] = $user && $employee && $user->id === $employee->user_id;
        return Inertia::render('Employee/EmInfo/Show', $data);
    }
    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Employee $employee)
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
        $data['companies'] = CompanyHierarchy::select('id', 'company_definition_id', 'hierarchy_name', 'abbreviation', 'upper_label', 'parent_label')->get();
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

        $data['employee'] = Employee::with(['country', 'state', 'city', 'gender', 'nationality', 'blood', 'salutation', 'religion', 'marital'])->find($employee->id);
        // dd($data['employee']);
        $user = auth()->user();
        $employee = Employee::where('user_id', $user->id)->first();
        $data['employee_id'] = $user && $employee && $user->id === $employee->user_id;
        return Inertia::render('Employee/EmInfo/Edit', $data);
    }

    /**
     * Update the specified resource in storage.
     */

    public function update(Request $request, Employee $employee)
    {
        // dd($request->all());
        $request->validate([
            'employee_id' => 'unique:employees,employee_id,' . $employee->id,
        ]);
        // Initialize data array
        $data = [];
        $data['updated_by'] = auth()->user()->id;
        // Check and update fields
        if ($request->has('employee_id')) {
            $data['employee_id'] = $request->employee_id;
        }
        if ($request->has('first_name')) {
            $data['first_name'] = $request->first_name;
        }
        if ($request->has('last_name')) {
            $data['last_name'] = $request->last_name;
        }
        if ($request->has('ctitle_id')) {
            $data['ctitle_id'] = $request->ctitle_id;
        }
        if ($request->has('date_of_join')) {
            $data['join_date'] = $request->date_of_join;
        }
        if ($request->has('nick_name')) {
            $data['nick_name'] = $request->nick_name;
        }
        if ($request->has('father_name')) {
            $data['father_name'] = $request->father_name;
        }
        if ($request->has('mother_name')) {
            $data['mother_name'] = $request->mother_name;
        }
        if ($request->has('spouse_name')) {
            $data['spouse_name'] = $request->spouse_name;
        }

        // Prepare the JSON fields for employee_informations
        if ($request->hasAny(['salutation_id', 'gender_id', 'blood_id', 'religion_id', 'nid_number', 'tin_no', 'nationality_id', 'marital_id', 'date_of_birth', 'age'])) {
            $data['employee_informations'] = json_encode([
                'salutation_id' => $request->input('salutation_id', json_decode($employee->employee_informations)->salutation_id ?? null),
                'gender_id' => $request->input('gender_id', json_decode($employee->employee_informations)->gender_id ?? null),
                'blood_id' => $request->input('blood_id', json_decode($employee->employee_informations)->blood_id ?? null),
                'religion_id' => $request->input('religion_id', json_decode($employee->employee_informations)->religion_id ?? null),
                'nid_number' => $request->input('nid_number', json_decode($employee->employee_informations)->nid_number ?? null),
                'tin_no' => $request->input('tin_no', json_decode($employee->employee_informations)->tin_no ?? null),
                'nationality_id' => $request->input('nationality_id', json_decode($employee->employee_informations)->nationality_id ?? null),
                'marital_id' => $request->input('marital_id', json_decode($employee->employee_informations)->marital_id ?? null),
                'date_of_birth' => $request->input('date_of_birth', json_decode($employee->employee_informations)->date_of_birth ?? null),
                'age' => $request->input('age', json_decode($employee->employee_informations)->age ?? null),
            ]);
        }

        // Prepare the JSON fields for employee_details
        if ($request->hasAny(['salary_id', 'ctitle_id', 'designation_id', 'clocation_id', 'subloc_id', 'cost_id', 'emtype_id', 'emcategory_id', 'date_of_join', 'secondary_id'])) {
            $data['employee_details'] = json_encode([
                'salary_id' => $request->input('salary_id', json_decode($employee->employee_details)->salary_id ?? null),
                'ctitle_id' => $request->input('ctitle_id', json_decode($employee->employee_details)->ctitle_id ?? null),
                'designation_id' => $request->input('designation_id', json_decode($employee->employee_details)->designation_id ?? null),
                'clocation_id' => $request->input('clocation_id', json_decode($employee->employee_details)->clocation_id ?? null),
                'subloc_id' => $request->input('subloc_id', json_decode($employee->employee_details)->subloc_id ?? null),
                'cost_id' => $request->input('cost_id', json_decode($employee->employee_details)->cost_id ?? null),
                'emtype_id' => $request->input('emtype_id', json_decode($employee->employee_details)->emtype_id ?? null),
                'emcategory_id' => $request->input('emcategory_id', json_decode($employee->employee_details)->emcategory_id ?? null),
                'date_of_join' => $request->input('date_of_join', json_decode($employee->employee_details)->date_of_join ?? null),
                'secondary_id' => $request->input('secondary_id', json_decode($employee->employee_details)->secondary_id ?? null),
            ]);
        }

        // Prepare the JSON fields for workstation_details
        if ($request->hasAny(['supervisor_id', 'shift_id']) || collect($request->all())->keys()->intersect(
            collect($definitions ?? CompanyDefinition::select('label_name')->get())->map(function ($def) {
                return strtolower(str_replace(' ', '_', $def['label_name'])) . '_id';
            })->toArray()
        )->isNotEmpty()) {
            $workstation = json_decode($employee->workstation_details ?? '{}');
            $details = [];

            // Dynamic fields from definitions
            $defs = $definitions ?? CompanyDefinition::select('label_name')->get();
            foreach ($defs as $def) {
                $key = strtolower(str_replace(' ', '_', $def['label_name'])) . '_id';
                $details[$key] = $request->input($key, $workstation->$key ?? null);
            }

            // Static fields
            $details['supervisor_id'] = $request->input('supervisor_id', $workstation->supervisor_id ?? null);
            $details['shift_id'] = $request->input('shift_id', $workstation->shift_id ?? null);

            $data['workstation_details'] = json_encode($details);
        }
        // dd($data['workstation_details']);
        // Prepare the JSON fields for Present Address
        if ($request->hasAny(['country_id', 'state_id', 'city_id', 'pre_zip', 'pre_address'])) {
            $data['present_address'] = json_encode([
                'country_id' => $request->input('pre_country_id', json_decode($employee->present_address)->country_id ?? null),
                'state_id' => $request->input('pre_state_id', json_decode($employee->present_address)->state_id ?? null),
                'city_id' => $request->input('pre_city_id', json_decode($employee->present_address)->city_id ?? null),
                'pre_zip' => $request->input('pre_zip', json_decode($employee->present_address)->pre_zip ?? null),
                'pre_address' => $request->input('pre_address', json_decode($employee->present_address)->pre_address ?? null),
            ]);
        }

        // Prepare the JSON fields for Permanent Address
        if ($request->hasAny(['country_id', 'state_id', 'city_id', 'per_zip', 'per_address'])) {
            $data['permanent_address'] = json_encode([
                'country_id' => $request->input('per_country_id', json_decode($employee->permanent_address)->country_id ?? null),
                'state_id' => $request->input('per_state_id', json_decode($employee->permanent_address)->state_id ?? null),
                'city_id' => $request->input('per_city_id', json_decode($employee->permanent_address)->city_id ?? null),
                'per_zip' => $request->input('per_zip', json_decode($employee->permanent_address)->per_zip ?? null),
                'per_address' => $request->input('per_address', json_decode($employee->permanent_address)->per_address ?? null),
            ]);
        }

        // Prepare the JSON fields for official_contacts
        if ($request->hasAny(['generale_line', 'direct_line', 'ofice_email', 'mobile'])) {
            $data['official_contacts'] = json_encode([
                'generale_line' => $request->input('generale_line', json_decode($employee->official_contacts)->generale_line ?? null),
                'direct_line' => $request->input('direct_line', json_decode($employee->official_contacts)->direct_line ?? null),
                'ofice_email' => $request->input('ofice_email', json_decode($employee->official_contacts)->ofice_email ?? null),
                'mobile' => $request->input('mobile', json_decode($employee->official_contacts)->mobile ?? null),
            ]);
        }

        // Prepare the JSON fields for social_contacts
        if ($request->hasAny(['facebook', 'twitter', 'linkedin', 'skype'])) {
            $data['social_contacts'] = json_encode([
                'facebook' => $request->input('facebook', json_decode($employee->social_contacts)->facebook ?? null),
                'twitter' => $request->input('twitter', json_decode($employee->social_contacts)->twitter ?? null),
                'linkedin' => $request->input('linkedin', json_decode($employee->social_contacts)->linkedin ?? null),
                'skype' => $request->input('skype', json_decode($employee->social_contacts)->skype ?? null),
            ]);
        }


        // Update work experiences
        if ($request->has('work_experiences')) {
            $workExperiences = json_decode($employee->work_experiences, true) ?? [];
            foreach ($request->input('work_experiences') as $index => $field) {
                $workExperiences[$index] = [
                    'company_name' => $field['company_name'] ?? $workExperiences[$index]['company_name'] ?? null,
                    'company_address' => $field['company_address'] ?? $workExperiences[$index]['company_address'] ?? null,
                    'designation' => $field['designation'] ?? $workExperiences[$index]['designation'] ?? null,
                    'from_date' => $field['from_date'] ?? $workExperiences[$index]['from_date'] ?? null,
                    'to_date' => $field['to_date'] ?? $workExperiences[$index]['to_date'] ?? null,
                    'department' => $field['department'] ?? $workExperiences[$index]['department'] ?? null,
                    'salary' => $field['salary'] ?? $workExperiences[$index]['salary'] ?? null,
                    'reason' => $field['reason'] ?? $workExperiences[$index]['reason'] ?? null,
                ];
            }
            $data['work_experiences'] = json_encode($workExperiences);
        }

        // Update dependent_details
        if ($request->has('dependent_details')) {
            $dependent_details = json_decode($employee->dependent_details, true) ?? [];
            foreach ($request->input('dependent_details') as $index => $field) {
                $dependent_details[$index] = [
                    'depend_name' => $field['depend_name'] ?? $dependent_details[$index]['depend_name'] ?? null,
                    'depend_relation' => $field['depend_relation'] ?? $dependent_details[$index]['depend_relation'] ?? null,
                    'depend_bitrh_day' => $field['depend_bitrh_day'] ?? $dependent_details[$index]['depend_bitrh_day'] ?? null,
                    'depend_gender' => $field['depend_gender'] ?? $dependent_details[$index]['depend_gender'] ?? null,
                    'depend_phone' => $field['depend_phone'] ?? $dependent_details[$index]['depend_phone'] ?? null,
                    'depend_email' => $field['depend_email'] ?? $dependent_details[$index]['depend_email'] ?? null,
                    'depend_address' => $field['depend_address'] ?? $dependent_details[$index]['depend_address'] ?? null,
                ];
            }
            $data['dependent_details'] = json_encode($dependent_details);
        }
        // Update emergency_details
        if ($request->has('emergency_details')) {
            $emergency_details = json_decode($employee->emergency_details, true) ?? [];
            foreach ($request->input('emergency_details') as $index => $field) {
                $emergency_details[$index] = [
                    'emergency_name' => $field['emergency_name'] ?? $emergency_details[$index]['emergency_name'] ?? null,
                    'emergency_relation' => $field['emergency_relation'] ?? $emergency_details[$index]['emergency_relation'] ?? null,
                    'emergency_bitrh_day' => $field['emergency_bitrh_day'] ?? $emergency_details[$index]['emergency_bitrh_day'] ?? null,
                    'emergency_gender' => $field['emergency_gender'] ?? $emergency_details[$index]['emergency_gender'] ?? null,
                    'emergency_phone' => $field['emergency_phone'] ?? $emergency_details[$index]['emergency_phone'] ?? null,
                    'emergency_email' => $field['emergency_email'] ?? $emergency_details[$index]['emergency_email'] ?? null,
                    'emergency_address' => $field['emergency_address'] ?? $emergency_details[$index]['emergency_address'] ?? null,
                ];
            }
            $data['emergency_details'] = json_encode($emergency_details);
        }
        // Update nominee_details
        if ($request->has('nominee_details')) {
            $nominee_details = json_decode($employee->nominee_details, true) ?? [];
            foreach ($request->input('nominee_details') as $index => $field) {
                $nominee_details[$index] = [
                    'statury_item' => $field['statury_item'] ?? $nominee_details[$index]['statury_item'] ?? null,
                    'nominee_name' => $field['nominee_name'] ?? $nominee_details[$index]['nominee_name'] ?? null,
                    'nominee_relation' => $field['nominee_relation'] ?? $nominee_details[$index]['nominee_relation'] ?? null,
                    'nominee_birth' => $field['nominee_birth'] ?? $nominee_details[$index]['nominee_birth'] ?? null,
                    'nominee_percent' => $field['nominee_percent'] ?? $nominee_details[$index]['nominee_percent'] ?? null,
                ];
            }
            $data['nominee_details'] = json_encode($nominee_details);
        }

        // Update edutactional_details
        if ($request->has('edutactional_details')) {
            $edutactional_details = json_decode($employee->edutactional_details, true) ?? [];
            foreach ($request->input('edutactional_details') as $index => $field) {
                $edutactional_details[$index] = [
                    'qualification' => $field['qualification'] ?? $edutactional_details[$index]['qualification'] ?? null,
                    'passing_year' => $field['passing_year'] ?? $edutactional_details[$index]['passing_year'] ?? null,
                    'major' => $field['major'] ?? $edutactional_details[$index]['major'] ?? null,
                    'board' => $field['board'] ?? $edutactional_details[$index]['board'] ?? null,
                    'institute' => $field['institute'] ?? $edutactional_details[$index]['institute'] ?? null,
                    'result' => $field['result'] ?? $edutactional_details[$index]['result'] ?? null,
                    'duration' => $field['duration'] ?? $edutactional_details[$index]['duration'] ?? null,
                    'edu_remarks' => $field['edu_remarks'] ?? $edutactional_details[$index]['edu_remarks'] ?? null,
                ];
            }
            $data['edutactional_details'] = json_encode($edutactional_details);
        }

        // Update traning_details
        if ($request->has('traning_details')) {
            $traning_details = json_decode($employee->traning_details, true) ?? [];
            foreach ($request->input('traning_details') as $index => $field) {
                $traning_details[$index] = [
                    'course_title' => $field['course_title'] ?? $traning_details[$index]['course_title'] ?? null,
                    'course_description' => $field['course_description'] ?? $traning_details[$index]['course_description'] ?? null,
                    'course_start_date' => $field['course_start_date'] ?? $traning_details[$index]['course_start_date'] ?? null,
                    'course_end_date' => $field['course_end_date'] ?? $traning_details[$index]['course_end_date'] ?? null,
                ];
            }
            $data['traning_details'] = json_encode($traning_details);
        }

        // Update certification_details
        if ($request->has('certification_details')) {
            $certification_details = json_decode($employee->certification_details, true) ?? [];
            foreach ($request->input('certification_details') as $index => $field) {
                $certification_details[$index] = [
                    'certification_name' => $field['certification_name'] ?? $certification_details[$index]['certification_name'] ?? null,
                    'certification_date' => $field['certification_date'] ?? $certification_details[$index]['certification_date'] ?? null,
                ];
            }
            $data['certification_details'] = json_encode($certification_details);
        }

        // Update bank_details
        if ($request->has('bank_details')) {
            $bank_details = json_decode($employee->bank_details, true) ?? [];
            foreach ($request->input('bank_details') as $index => $field) {
                $bank_details[$index] = [
                    'bank_name' => $field['bank_name'] ?? $bank_details[$index]['bank_name'] ?? null,
                    'branch_name' => $field['branch_name'] ?? $bank_details[$index]['branch_name'] ?? null,
                    'account_number' => $field['account_number'] ?? $bank_details[$index]['account_number'] ?? null,
                    'account_type' => $field['account_type'] ?? $bank_details[$index]['account_type'] ?? null,
                    'currency' => $field['currency'] ?? $bank_details[$index]['currency'] ?? null,
                    'account_start' => $field['account_start'] ?? $bank_details[$index]['account_start'] ?? null,
                    'active' => $field['active'] ?? $bank_details[$index]['active'] ?? null,
                    'bank_order' => $field['bank_order'] ?? $bank_details[$index]['bank_order'] ?? null,
                ];
            }
            $data['bank_details'] = json_encode($bank_details);
        }

        // Update passport_others
        if ($request->has('passport_others')) {
            $passport_others = json_decode($employee->passport_others, true) ?? [];
            foreach ($request->input('passport_others') as $index => $field) {
                $passport_others[$index] = [
                    'article_category' => $field['article_category'] ?? $passport_others[$index]['article_category'] ?? null,
                    'passport_issue' => $field['passport_issue'] ?? $passport_others[$index]['passport_issue'] ?? null,
                    'passport_expire' => $field['passport_expire'] ?? $passport_others[$index]['passport_expire'] ?? null,
                    'passport_dno' => $field['passport_dno'] ?? $passport_others[$index]['passport_dno'] ?? null,
                    'country_of_origin' => $field['country_of_origin'] ?? $passport_others[$index]['country_of_origin'] ?? null,
                    'place_of_issue' => $field['place_of_issue'] ?? $passport_others[$index]['place_of_issue'] ?? null,
                    'comments' => $field['comments'] ?? $passport_others[$index]['comments'] ?? null,
                ];
            }
            $data['passport_others'] = json_encode($passport_others);
        }

        // Update attachments
        if ($request->has('attachments')) {
            $attachments = json_decode($employee->attachments, true) ?? [];
            foreach ($request->input('attachments') as $index => $field) {
                $attachments[$index] = [
                    'attachment_name' => $field['attachment_name'] ?? $attachments[$index]['attachment_name'] ?? null,
                    'attachment_type' => $field['attachment_type'] ?? $attachments[$index]['attachment_type'] ?? null,
                    'visible_to' => $field['visible_to'] ?? $attachments[$index]['visible_to'] ?? null,
                    'document_no' => $field['document_no'] ?? $attachments[$index]['document_no'] ?? null,
                    'submit_date' => $field['submit_date'] ?? $attachments[$index]['submit_date'] ?? null,
                ];
            }
            $data['attachments'] = json_encode($attachments);
        }

        // Update office_items
        if ($request->has('office_items')) {
            $office_items = json_decode($employee->office_items, true) ?? [];
            foreach ($request->input('office_items') as $index => $field) {
                $office_items[$index] = [
                    'office_item_name' => $field['office_item_name'] ?? $office_items[$index]['office_item_name'] ?? null,
                    'office_date_issue' => $field['office_date_issue'] ?? $office_items[$index]['office_date_issue'] ?? null,
                    'office_returnable_date' => $field['office_returnable_date'] ?? $office_items[$index]['office_returnable_date'] ?? null,
                    'quantity' => $field['quantity'] ?? $office_items[$index]['quantity'] ?? null,
                    'model' => $field['model'] ?? $office_items[$index]['model'] ?? null,
                    'condition' => $field['condition'] ?? $office_items[$index]['condition'] ?? null,
                    'serial_number' => $field['serial_number'] ?? $office_items[$index]['serial_number'] ?? null,
                    'remarks' => $field['remarks'] ?? $office_items[$index]['remarks'] ?? null,
                ];
            }
            $data['office_items'] = json_encode($office_items);
        }


        if ($request->hasFile('image')) {
            $filename = time() . '.' . $request->image->extension();
            $request->image->move('images/employee/profile', $filename);
            $data['image'] = $filename;
        }
        if ($request->hasFile('signature')) {
            $filename = time() . '.' . $request->signature->extension();
            $request->signature->move('images/employee/signature', $filename);
            $data['signature'] = $filename;
        }
        if ($request->hasFile('cover')) {
            $filename = time() . '.' . $request->cover->extension();
            $request->cover->move('images/employee/cover', $filename);
            $data['cover'] = $filename;
        }
        // dd($data);
        // Update the employee record
        $employee->update($data);


        // $oldData = $employee->getOriginal();
        $oldData = $employee->getAttributes();



        if ($employee->update($data)) {
            $changes = array_diff_assoc($data, $oldData);
            // dd($changes);

            if (!empty($changes)) {
                // Optionally format the changes for better readability
                $formattedChanges = json_encode($changes);

                EmployeeLog::create([
                    'employee_id' => $employee->id,
                    'action' => 'updated',
                    'changes' => $formattedChanges,
                    'performed_by' => auth()->id(),
                ]);
            }

            return redirect()->back()->with('success', 'Employee updated successfully');
        }

        return redirect()->back()->with('error', 'Failed to update employee');
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Employee $employee, $id)
    {

        $employee = Employee::find($id);

        if ($employee) {
            $employee->deleted_by = auth()->user()->id;
            $employee->save();
            $employee->delete();

            return redirect()->route('employee.index')
                ->with('success', 'Data Trashted Successfully');
        }

        return redirect()->route('employee.index')
            ->with('error', 'Data not found');
    }

    public function trash()
    {
        $data['user'] = auth()->user();
        $data['employees'] = Employee::onlyTrashed()->latest()->get();
        return Inertia::render('Employee/EmInfo/Trash', $data);
    }
    public function restore($id)
    {
        $employee = Employee::onlyTrashed()->find($id);
        $employee->restore();
        return redirect()->route('employee.index')->with('success', 'Data Restored Successfully');
    }

    public function delete($id)
    {
        $employee = Employee::onlyTrashed()->find($id);
        $employee->forceDelete();
        return redirect()->route('employee.trash')->with('success', 'Data Deleted Successfully');
    }

    public function self(Employee $employee)
    {
        $data['users'] = User::all();
        $data['employees'] = Employee::get();
        $data['salutations'] = Salutation::get();
        $data['religions'] = Religion::get();
        $data['genders'] = Gender::get();
        $data['attachments'] = Attachment::get();
        $data['bloods'] = Blood::get();
        $data['maritals'] = Marital::get();
        $data['nationalities'] = Nationality::get();
        $data['educations'] = Education::get();
        $data['exams'] = Exam::get();
        $data['relations'] = Relation::get();
        $data['companies'] = CompanyHierarchy::all();
        $data['emtypes'] = Emtype::get();
        $data['emcategories'] = Emcategory::get();
        $data['salarygrades'] = Salarygrade::get();
        $data['ctitles'] = Ctitle::all();
        $data['designations'] = Designation::get();
        $data['costs'] = Cost::get();
        $data['locations'] = Location::get();
        $data['subLocations'] = SubLocation::get();

        $data['countries'] = Country::select('id', 'name')->get()->toArray();
        $data['states'] = State::select('id', 'country_id', 'name')->get()->toArray();
        $data['cities'] = City::select('id', 'country_id', 'state_id', 'name')->get()->toArray();
        $data['currencies'] = Currency::select('id', 'name', 'code', 'symbol')->get()->toArray();

        $data['relations'] = Relation::select('id', 'name')->get()->toArray();

        $data['employee'] = Employee::with(['country', 'state', 'city', 'gender', 'nationality', 'blood', 'salutation', 'religion', 'marital'])->find($employee->id);
        $user = auth()->user();
        $employee = Employee::where('user_id', $user->id)->first();
        $data['employee_id'] = $user && $employee && $user->id === $employee->user_id;
        return Inertia::render('Employee/EmInfo/Self', $data);
    }
    public function changeStatus(Request $request, $id)
    {
        // Find the main user by ID
        $employee = Employee::find($id);

        if (!$employee) {
            return response()->json(['error' => 'Employee not found'], 404);
        }

        // Update the main user's status
        $employee->status = $request->input('status');
        $employee->save();

        $userId = $employee->user_id;

        if ($userId) {
            $user = User::find($userId);
            if ($user) {
                $user->status = $request->input('status');
                $user->save();
            }
        }

        return response()->json(['success' => 'Status updated successfully']);
    }

    public function downloadPDF($id)
    {
        // Fetch employee with necessary relationships
        $employee = Employee::with([
            'country',
            'state',
            'city',
            'gender',
            'nationality',
            'blood',
            'salutation',
            'religion',
            'marital'
        ])->findOrFail($id);

        // Fetch related data only once and store them in arrays for use in the PDF view
        $countries = Country::select('id', 'name')->get()->keyBy('id');
        $states = State::select('id', 'country_id', 'name')->get()->keyBy('id');
        $cities = City::select('id', 'country_id', 'state_id', 'name')->get()->keyBy('id');

        // Fetch other data that might be needed for the PDF
        $data = [
            'users' => User::all(),
            'employees' => Employee::all(),
            'salutations' => Salutation::select('id', 'name')->get(),
            'religions' => Religion::select('id', 'name')->get(),
            'genders' => Gender::select('id', 'name')->get(),
            'attachments' => Attachment::select('id', 'name')->get(),
            'bloods' => Blood::select('id', 'name')->get(),
            'maritals' => Marital::select('id', 'name')->get(),
            'nationalities' => Nationality::select('id', 'name')->get(),
            'educations' => Education::select('id', 'name')->get(),
            'exams' => Exam::select('id', 'name')->get(),
            'relations' => Relation::select('id', 'name')->get(),
            'companies' => CompanyHierarchy::select('id', 'company_definition_id', 'hierarchy_name')->get(),
            'emtypes' => Emtype::select('id', 'name')->get(),
            'emcategories' => Emcategory::select('id', 'name')->get(),
            'salarygrades' => Salarygrade::select('id', 'name')->get(),
            'ctitles' => Ctitle::select('id', 'name')->get(),
            'designations' => Designation::select('id', 'name')->get(),
            'costs' => Cost::select('id', 'cost_name')->get(),
            'locations' => Location::select('id', 'location_name')->get(),
            'subLocations' => SubLocation::select('id', 'name', 'location_id')->get(),
            'countries' => $countries,
            'states' => $states,
            'cities' => $cities,
            'currencies' => Currency::select('id', 'name', 'code', 'symbol')->get(),
        ];
        // Pass the data to the PDF view and generate the PDF
        $pdf = Pdf::loadView('pdf.employee', compact('employee', 'data'))->setPaper('A4', 'portait');
        // Return the PDF for download
        return $pdf->download('employee-info.pdf');
        // return Inertia::render('Employee/EmInfo/PrintPage', compact('employee', 'data'));
        // return view('pdf.employee', compact('employee', 'data'));
    }

    // employeeData 
    public function employeeData($id)
    {
        $employee = Employee::findOrFail($id);
        $salutations = Salutation::pluck('name', 'id');
        $nationalities = Nationality::pluck('name', 'id');
        $gender = Gender::pluck('name', 'id');
        $blood = Blood::pluck('name', 'id');
        $marital = Marital::pluck('name', 'id');
        $religion = Religion::pluck('name', 'id');
        $countries = Country::pluck('name', 'id');
        $states = State::pluck('name', 'id');
        $cities = City::pluck('name', 'id');
        // $designation = Designation::pluck('name', 'id');
        $employee->employee_informations = json_decode($employee->employee_informations, true);
        $employee->dependent_details = json_decode($employee->dependent_details, true);
        $employee->nid_number = $employee->employee_informations['nid_number'] ?? 'N/A';
        $employee->age = $employee->employee_informations['age'] ?? 'N/A';
        $employee->date_of_birth = $employee->employee_informations['date_of_birth'] ?? 'N/A';
        $employee->tin_no = $employee->employee_informations['tin_no'] ?? 'N/A';
        $employee->salutation_name = $salutations[$employee->employee_informations['salutation_id']] ?? 'N/A';
        $employee->nationality = $nationalities[$employee->employee_informations['nationality_id']] ?? 'N/A';
        $employee->work_experiences = json_decode($employee->work_experiences, true) ?? [];
        $employee->emergency_details = json_decode($employee->emergency_details, true) ?? [];
        $employee->nominee_details = json_decode($employee->nominee_details, true) ?? [];
        $employee->edutactionalDetails = json_decode($employee->edutactional_details, true) ?? [];
        $employee->traning_details = json_decode($employee->traning_details, true) ?? [];
        $employee->bankDetails = json_decode($employee->bank_details, true) ?? [];
        $employee->passportOthers = json_decode($employee->passport_others, true) ?? [];
        $employee->attachments = json_decode($employee->attachments, true) ?? [];
        $employee->officeItems = json_decode($employee->office_items, true) ?? [];
        $employee->gender = $gender[$employee->employee_informations['gender_id']] ?? 'N/A';
        $employee->blood = $blood[$employee->employee_informations['blood_id']] ?? 'N/A';
        $employee->marital = $marital[$employee->employee_informations['marital_id']] ?? 'N/A';
        $employee->religion = $religion[$employee->employee_informations['religion_id']] ?? 'N/A';

        $supervisor_ids = json_decode($employee->supervisor_reporting, true) ?? [];
        $employee->supervisors = Employee::whereIn('id', $supervisor_ids)->selectRaw("CONCAT(first_name, ' ', last_name) as full_name")->pluck('full_name')->toArray();
        $direct_ids = json_decode($employee->direct_reporting, true) ?? [];
        $employee->direct = Employee::whereIn('id', $direct_ids)->selectRaw("CONCAT(first_name, ' ', last_name) as full_name")->pluck('full_name')->toArray();
        $indirect_ids = json_decode($employee->indirect_reporting, true) ?? [];
        $employee->indirect = Employee::whereIn('id', $indirect_ids)->selectRaw("CONCAT(first_name, ' ', last_name) as full_name")->pluck('full_name')->toArray();

        // dd($employee);

        $pdf = Pdf::loadView('pdf.employee', compact('employee', 'countries', 'states', 'cities'))->setPaper('A4', 'portait');
        // Return the PDF for download
        return $pdf->download('employee-info.pdf');
        // return view('pdf/employee',compact('employee', 'countries', 'states', 'cities'));

    }
}
