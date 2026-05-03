<?php

namespace App\Imports;

use App\Mail\WelcomeMail;
use App\Models\User;
use App\Models\admin\Employee;
use App\Notifications\NewNotification;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Hash;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Spatie\Permission\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;

class UsersImport implements ToModel, WithHeadingRow
{
    /**
     * @param array $row
     *
     * @return \Illuminate\Database\Eloquent\Model|null
     */
    public function model(array $row): ?Model
    {
        // Log the incoming row data for debugging
        \Log::info('Row data:', $row);

        // Ensure the name field is present and not empty
        if (empty($row['name'])) {
            \Log::warning('Missing name for row', $row);

            return null; // Skip this row if name is missing
        }


        $employee_informations = [
            'first_name'    => $row['first_name'] ?? null,
            'last_name'     => $row['last_name'] ?? null,
            'salutation_id' => $row['salutation_id'] ?? null,
            'gender_id'     => $row['gender_id'] ?? null,
            'blood_id'      => $row['blood_id'] ?? null,
            'religion_id'   => $row['religion_id'] ?? null,
            'nid_number'    => $row['nid_number'] ?? null,
            'tin_no'        => $row['tin_no'] ?? null,
            'nationality_id' => $row['nationality_id'] ?? null,
            'marital_id'    => $row['marital_id'] ?? null,
            'date_of_birth' => $row['date_of_birth'] ?? null,
            'age'           => $row['age'] ?? null,
        ];
        $employeeDetails = [
            'salary_id'         => $row['salary_id'] ?? null,
            'ctitle_id'        => $row['ctitle_id'] ?? null,
            'designation_id'   => $row['designation_id'] ?? null,
            'clocation_id'     => $row['clocation_id'] ?? null,
            'subloc_id'        => $row['subloc_id'] ?? null,
            'cost_id'          => $row['cost_id'] ?? null,
            'emtype_id'        => $row['emtype_id'] ?? null,
            'emcategory_id'    => $row['emcategory_id'] ?? null,
            'date_of_join'     => $row['date_of_join'] ?? null,
            'secondary_id'     => $row['secondary_id'] ?? null,
        ];

        $workstation_details = [
            'group_id'          => $row['group_id'] ?? null,
            'company_id'        => $row['company_id'] ?? null,
            'department_id'     => $row['department_id'] ?? null,
            'subdepartment_id'  => $row['subdepartment_id'] ?? null,
            'team_id'           => $row['team_id'] ?? null,
            'director_id'       => $row['director_id'] ?? null,
        ];
        $present_address = [
            'country_id'      => $row['country_id'] ?? null,
            'state_id'        => $row['state_id'] ?? null,
            'city_id'         => $row['city_id'] ?? null,
            'pre_zip'         => $row['pre_zip'] ?? null,
            'pre_address'     => $row['pre_address'] ?? null,
        ];
        $permanent_address = [
            'country_id'      => $row['country_id'] ?? null,
            'state_id'        => $row['state_id'] ?? null,
            'city_id'         => $row['city_id'] ?? null,
            'per_zip'         => $row['per_zip'] ?? null,
            'per_address'     => $row['per_address'] ?? null,
        ];

        // Check if the image URL or path is provided
        $imagePath = isset($row['image']) ? $row['image'] : null;

        // First, create the user record
        $user = User::create([
            'name'     => $row['name'],
            'email'    => $row['email'],
            'password' => Hash::make($row['email']),
            'client_id' => auth()->user()->id,
            'image'    => $imagePath,
        ]);

        // $user->assignRole($request->input('roles'));
        $roleNames = Role::whereIn('id', [3])->pluck('name')->toArray();

        // Assign roles to the user
        $user->assignRole($roleNames);


        $employeeId = $this->generateEmployeeId();

        // Then, create the employee record, using the user ID
        Employee::create([
            'employee_id'       => $employeeId,
            'user_id'           => $user->id,
            'client_id'         => auth()->user()->id,
            'cat_id'            => $row['cat_id'] ?? null,
            'sub_cat_id'        => $row['sub_cat_id'] ?? null,
            'company_id'        => $row['company_id'] ?? null,
            'first_name'        => $row['first_name'] ??  $user->name,
            'last_name'         => $row['last_name'] ?? null,
            'join_date'         => $row['join_date'] ?? null,
            'salutation_id'     => $row['salutation_id'] ?? null,
            'religion_id'       => $row['religion_id'] ?? null,
            'gender_id'         => $row['gender_id'] ?? null,
            'date_of_birth'     => $row['date_of_birth'] ?? null,
            'nid_number'        => $row['nid_number'] ?? null,
            'tin_no'            => $row['tin_no'] ?? null,
            'nationality_id'    => $row['nationality_id'] ?? null,
            'blood_id'          => $row['blood_id'] ?? null,
            'marital_id'        => $row['marital_id'] ?? null,
            'age'               => $row['age'] ?? null,
            'relation_id'       => $row['relation_id'] ?? null,
            'nick_name'         => $row['nick_name'] ?? null,
            'father_name'       => $row['father_name'] ?? null,
            'mother_name'       => $row['mother_name'] ?? null,
            'spouse_name'       => $row['spouse_name'] ?? null,
            'employee_informations' => json_encode($employee_informations ?? []),
            'employee_details'   => json_encode($employeeDetails ?? []),
            'workstation_details'   => json_encode($workstation_details ?? []),
            'present_address'   => json_encode($present_address ?? []),
            'permanent_address' => json_encode($permanent_address ?? []),
            'official_contacts' => json_encode($row['official_contacts'] ?? []),
            'social_contacts'   => json_encode($row['social_contacts'] ?? []),
            'work_experiences'  => json_encode($row['work_experiences'] ?? []),
            'dependent_details' => json_encode($row['dependent_details'] ?? []),
            'emergency_details' => json_encode($row['emergency_details'] ?? []),
            'nominee_details'   => json_encode($row['nominee_details'] ?? []),
            'edutactional_details' => json_encode($row['edutactional_details'] ?? []),
            'traning_details'   => json_encode($row['traning_details'] ?? []),
            'certification_details' => json_encode($row['certification_details'] ?? []),
            'bank_details'      => json_encode($row['bank_details'] ?? []),
            'passport_others'   => json_encode($row['passport_others'] ?? []),
            'attachments'       => json_encode($row['attachments'] ?? []),
            'office_items'      => json_encode($row['office_items'] ?? []),
            'direct_reporting'  => json_encode($row['direct_reporting'] ?? []),
            'indirect_reporting' => json_encode($row['indirect_reporting'] ?? []),
            'supervisor_reporting' => json_encode($row['supervisor_reporting'] ?? []),
            'image'             => $row['image'] ?? null,
            'signature'         => $row['signature'] ?? null,
            'cover'             => $row['cover'] ?? null,
            'status'            => 1,
        ]);

        // Send welcome email
        // $urlLink = $request->root();
        $urlLink = "https://demo.myhrlounge.com/";
        $users = [
            'name' => $user->name,
            'email' => $user->email,
            'password' => $user->password,
            'link' => $urlLink,
        ];
        Mail::to($user->email)->send(new WelcomeMail($users));

        // Send notification
        $datas = $user->email;
        User::find(Auth::user()->id)->notify(new NewNotification($datas));


        return $user;
    }
    protected function generateEmployeeId($prefix = '1')
    {
        // Get the last employee record
        $lastEmployee = Employee::orderBy('id', 'desc')->first();

        if ($lastEmployee) {
            // Extract the numeric part from the last employee_id and increment it
            $lastId = intval(substr($lastEmployee->employee_id, strlen($prefix)));
            $nextId = $lastId + 1;
        } else {
            // Start from 1 if no previous employee_id exists
            $nextId = 1;
        }

        // Format the nextId to ensure it has leading zeros
        $formattedId = str_pad($nextId, 5, '0', STR_PAD_LEFT);

        return $prefix . $formattedId;
    }
}
