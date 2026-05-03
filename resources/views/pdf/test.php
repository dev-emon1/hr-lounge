<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Employee Information</title>
    <style>
      *{
        margin: 0;
        padding: 0;
      } 
        header{
        text-align: center;
        /* width: 60%;
        margin: 0px auto; */
        background-color:#f4f4f4;
        padding: 20px 0px;
     }
     header h4{
      padding: 2px 0px;
     }
        .container {
            /* width: 100%; */
            max-width: 1200px;
            margin: auto;
            background-color: #f7f4f4c2;
            padding: 20px 10px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(27, 26, 26, 0.1);
        }

        h2 {
            background-color: #efefef;
            text-align: center;
             padding: 5px 0px;
             border:2px solid #e5e5e5;
             margin-top: 14px;
        }

        .generalTable{
            text-align: left;
            border: var(--border);
            margin: 0;
        }
        .tdspace{
          padding-right: 4px;
        }  
    .generalTable th, .generalTable td{
      border: var(--border);
            text-align: left;
        }

        .signature {
            padding-top: 10px;
        }
        /* work details start  */
    .wordexpreance {
    margin-bottom: 10px;
    }
    .wordexpreance h4{
        padding-left: 20px;
        padding-top:4px

    }

    .form-row {
    display: flex;
    justify-content: space-between;
    margin: 10px 0;
    }

    .label {
    font-weight: bold;
    width: 30%;
    }
    .input {
    width: 65%;
    
    }
    table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 10px;
    }

    table th, table td {
    padding: 8px 12px;
    border: var(--border);
    text-align: center;
    border: 1px solid #ddd;
    }
    table th {
        background-color: var(--bgcolog);
    }
    table td {
    font-size: 13px;
    }
    footer{
    text-align: center;
    border-top: 5px double #e5e5e5;
    padding: 20px 0px 10px 0px;
    }
    .footerclr{
    color: blue;
    }
 
    @media (min-width: 576px) { 
    .container {
          
            background-color: #f7f4f4c2;
            padding: 0;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(27, 26, 26, 0.1);
        }
        table {
        width: 100%;
        border-collapse: collapse;
    }
    th {
        border: 1px solid #000;
        padding:0!important;
        text-align: left;
        font-size: 13px

    }
    td {
        border: 1px solid #000;
        padding:0!important;
        text-align: left;
        font-size: 12px
    }
 
 }
 @media (max-width: 768px) {
    .container {
            width: 100%;
            max-width: 1200px;
            margin: auto;
            background-color: #f7f4f4c2;
            padding: 0px!important;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(27, 26, 26, 0.1);
        }
    .form-row {
        flex-direction: column;
        align-items: flex-start;
    }
    table {
        width: 100%;
        border-collapse: collapse;
        page-break-inside: auto;
    }

    .label, .input {
        width: 100%;
    }
       
        th {
        border: 1px solid #000;
        padding:0!important;
        text-align: left;
        font-size: 13px

    }
    td {
        border: 1px solid #000;
        padding:0!important;
        text-align: left;
        font-size: 12px
    }
    
}


    </style>
</head>
<body>
    <header>
        <h1>Employee Profile</h1>
        <h4>Company Name :</h4>
        <h4>Designation:</h4>
        <h4>Employee ID:</h4>
    </header>
    <section class="container">
        <!-- general information start  -->
        <h2>General Information</h2>
        <div style="overflow-x:auto;">
            <table class="generalTable">
                <tbody>
                    <tr>
                        <th>Salutation</th>
                        <td>:{{ $employee->salutation ? $employee->salutation->name : 'N/A' }}</td>
                        <th>NID Number</th>
                        <td>:{{ $employee->nid_number ?: 'N/A' }}</td>
                    </tr>
                    <tr>
                        <th> Full Name</th>
                        <td>:{{ $fullName = $employee ? trim($employee->first_name . ' ' . $employee->last_name) : ''}}</td>
                        <th>Nationality</th>
                        <td>:{{ $employee->nationality ? $employee->nationality->name : 'N/A' }}</td>
                    </tr>
                    <tr>
                        <th> Religion</th>
                        <td>:{{ $employee->religion ? $employee->religion->name : 'N/A' }}</td>
                        <th> TIN Certificate</th>
                        <td>:{{ $employee->tin_no ?: 'N/A' }}</td>
                    </tr>
                    <tr>
                        <th>Gender</th>
                        <td>:{{ $employee->gender ? $employee->gender->name : 'N/A' }}</td>
                        <th>Blood Group</th>
                        <td>:{{ $employee->blood ? $employee->blood->name : 'N/A' }}</td>
                    </tr>
                    <tr>
                        <th> Age</th>
                        <td>:{{ $employee->age ?: 'N/A' }}</td>
                        <th> Marital Status</th>
                        <td>:{{ $employee->marital ? $employee->marital->name : 'N/A' }}</td>
                    </tr>
                    <tr>
                        <th> Date of Birth</th>
                        <td>:{{ $employee->date_of_birth }}</td>
                        <th>Signature</th>
                        <td class="signature">
                            <img src="{{ $employee->signature ? '/images/employee/signature/' . $employee->signature : 'N/A' }}" alt="Signature" width="100" />
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <!-- Personal Address start  -->
        <h2>Personal Address</h2>
        <div>
            <table class="generalTable">
                <tbody>
                    <div class="personaladHeading">
                    <p >Present Address</p>
                    <p >Permanent Address</p>
                   </div> 
                    <tr>
                      @php
                      $preAddress = json_decode($employee->present_address, true) ?? [];
                      $pre_country = isset($preAddress['country_id']) && isset($countries[$preAddress['country_id']])
                      ? $countries[$preAddress['country_id']]['name']
                      : 'N/A';

                      $pre_state = isset($preAddress['state_id']) && isset($states[$preAddress['state_id']])
                      ? $states[$preAddress['state_id']]['name']
                      : 'N/A';

                      $pre_city = isset($preAddress['city_id']) && isset($cities[$preAddress['city_id']])
                      ? $cities[$preAddress['city_id']]['name']
                      : 'N/A';
                      @endphp
                          @php
                          $perAddress = json_decode($employee->permanent_address, true) ?? [];
                          $per_country = isset($perAddress['country_id']) && isset($countries[$perAddress['country_id']])
                          ? $countries[$perAddress['country_id']]['name']
                          : 'N/A';

                          $per_state = isset($perAddress['state_id']) && isset($states[$perAddress['state_id']])
                          ? $states[$perAddress['state_id']]['name']
                          : 'N/A';

                          $per_city = isset($perAddress['city_id']) && isset($cities[$perAddress['city_id']])
                          ? $cities[$preAddress['city_id']]['name']
                          : 'N/A';
                          @endphp
                        <th>Country</th>
                        <td>:{{ $pre_country }}</td>
                        
                        <th>Country</th>
                        <td>:{{ $per_country }}</td>
                    </tr>
                    <tr>
                        <th>State</th>
                        <td>:{{ $pre_state }}</td>
                        <th>State</th>
                        <td>:{{ $per_state }}</td>
                    </tr>
                    <tr>
                        <th> City</th>
                        <td>:{{ $pre_city }}</td>
                        <th> City</th>
                        <td>:{{ $per_city }}</td>
                    </tr>
                    <tr>
                        <th>Zip Code  </th>
                        <td>:{{ $preAddress['pre_zip'] ?? 'N/A'  }}</td>
                        <th>Zip Code  </th>
                        <td>:{{ $perAddress['per_zip'] ?? 'N/A'  }}</td>
                    </tr>
    
                </tbody>
            </table>
        </div>
        <!-- Official Contact start  -->
        <h2>Official Contact    </h2>
        <div>
            <table class="generalTable">
                <tbody>
                  @php
                  $official_contacts = json_decode($employee->official_contacts, true) ?? [];
                  $generale_line = isset($official_contacts['generale_line']) && isset($generale_line[$official_contacts['generale_line']])
                  ? $generale_line[$official_contacts['generale_line']]
                  : 'N/A';

                  $direct_line = isset($official_contacts['direct_line']) && isset($direct_line[$official_contacts['direct_line']])
                  ? $direct_line[$official_contacts['direct_line']]
                  : 'N/A';

                  $ofice_email = isset($official_contacts['ofice_email']) && isset($ofice_email[$official_contacts['ofice_email']])
                  ? $ofice_email[$official_contacts['ofice_email']]
                  : 'N/A';
                  $mobile = isset($official_contacts['mobile']) && isset($mobile[$official_contacts['mobile']])
                  ? $mobile[$official_contacts['mobile']]
                  : 'N/A';
                  @endphp
                  
                    <tr>
                        <th>General Line  </th>
                        <td>:{{ $generale_line['generale_line'] ?? 'N/A'  }}</td>
                        <th>Email</th>
                        <td>:{{ $ofice_email['ofice_email'] ?? 'N/A'  }}</td>
                    </tr>
                    
                    <tr>
                        <th>DirectLine/Extention  </th>
                        <td>:{{ $direct_line['ofice_email'] ?? 'N/A'  }}</td>
                        <th>Mobile</th>
                        <td>:{{ $mobile['mobile'] ?? 'N/A'  }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <!-- Work Experience start  -->
        <div class="wordexpreance"style="overflow-x:auto;">
            <h2>Work Experience</h2>
            <!-- Work Experience table -->
            <table>
              <thead>
                <tr>
                  <th>Company Name</th>
                  <th>Address</th>
                  <th>Designation</th>
                  <th>From Date</th>
                  <th>To Date</th>
                  <th>Department</th>
                  <th>Salary</th>
                  <th>Reason for Leaving</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  @php
                  $workExperiences = json_decode($employee->work_experiences, true) ?? [];
                  $company_name = isset($workExperiences['company_name']) && isset($company_name[$workExperiences['company_name']])
                  ? $company_name[$workExperiences['company_name']]
                  : 'N/A';

                  $company_address = isset($workExperiences['company_address']) && isset($company_address[$workExperiences['company_address']])
                  ? $company_address[$workExperiences['company_address']]
                  : 'N/A';

                  $designation = isset($workExperiences['designation']) && isset($designation[$workExperiences['designation']])
                  ? $designation[$workExperiences['designation']]
                  : 'N/A';
                  $from_date = isset($workExperiences['from_date']) && isset($from_date[$workExperiences['from_date']])
                  ? $from_date[$workExperiences['from_date']]
                  : 'N/A';
                  $to_date = isset($workExperiences['to_date']) && isset($to_date[$workExperiences['to_date']])
                  ? $to_date[$workExperiences['to_date']]
                  : 'N/A';
                  $department = isset($workExperiences['department']) && isset($from_date[$workExperiences['department']])
                  ? $department[$workExperiences['department']]
                  : 'N/A';
                  $salary = isset($workExperiences['salary']) && isset($salary[$workExperiences['salary']])
                  ? $salary[$workExperiences['salary']]
                  : 'N/A';
                  $reason = isset($workExperiences['reason']) && isset($reason[$workExperiences['reason']])
                  ? $reason[$workExperiences['reason']]
                  : 'N/A';
                  @endphp

                  <td>{{ $company_name['company_name'] ?? 'N/A'  }}</td>
                  <td>{{ $company_address['company_address'] ?? 'N/A'  }}</td>
                  <td>{{ $designation['designation'] ?? 'N/A'  }}</td>
                  <td>{{ $from_date['from_date'] ?? 'N/A'  }}</td>
                  <td>{{ $to_date['to_date'] ?? 'N/A'  }}</td>
                  <td>{{ $department['department'] ?? 'N/A'  }}</td>
                  <td>{{ $salary['salary'] ?? 'N/A'  }}</td>
                  <td>{{ $reason['reason'] ?? 'N/A'  }}</td>
                 
                </tr>
              </tbody>
            </table>
          </div>
    
     <!-- Family Information start  -->
     <div class="wordexpreance" style="overflow-x:auto;">
        <h2>Family Information</h2>
        <!-- Family Information table -->
         <h4>Dependent Details</h4>
        <table>
          <thead>
            <tr>
              <th> Name</th>
              <th>Relation</th>
              <th>Date of Birth</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              @php
              $dependentDetails = json_decode($employee->dependent_details, true) ?? [];
              $depend_name = isset($dependentDetails['depend_name']) && isset($depend_name[$dependentDetails['depend_name']])
              ? $depend_name[$dependentDetails['depend_name']]
              : 'N/A';

              $depend_relation = isset($dependentDetails['depend_relation']) && isset($depend_relation[$dependentDetails['depend_relation']])
              ? $depend_relation[$dependentDetails['depend_relation']]
              : 'N/A';

              $depend_bitrh_day = isset($dependentDetails['depend_bitrh_day']) && isset($depend_bitrh_day[$dependentDetails['depend_bitrh_day']])
              ? $depend_bitrh_day[$dependentDetails['depend_bitrh_day']]
              : 'N/A';
              $depend_gender = isset($dependentDetails['depend_gender']) && isset($depend_gender[$dependentDetails['depend_gender']])
              ? $depend_gender[$dependentDetails['depend_gender']]
              : 'N/A';
              $depend_phone = isset($dependentDetails['depend_phone']) && isset($depend_phone[$dependentDetails['depend_phone']])
              ? $depend_phone[$dependentDetails['depend_phone']]
              : 'N/A';
              $depend_email = isset($dependentDetails['depend_email']) && isset($depend_email[$dependentDetails['depend_email']])
              ? $depend_email[$dependentDetails['depend_email']]
              : 'N/A';
              $depend_address = isset($dependentDetails['depend_address']) && isset($depend_address[$dependentDetails['depend_address']])
              ? $depend_address[$dependentDetails['depend_address']]
              : 'N/A';
            
              @endphp

              <td>{{ $depend_name['depend_name'] ?? 'N/A'  }}</td>
              <td>{{ $depend_relation['depend_relation'] ?? 'N/A'  }}</td>
              <td>{{ $depend_bitrh_day['depend_bitrh_day'] ?? 'N/A'  }}</td>
              <td>{{ $depend_gender['depend_gender'] ?? 'N/A'  }}</td>
              <td>{{ $depend_phone['depend_phone'] ?? 'N/A'  }}</td>
              <td>{{ $depend_email['depend_email'] ?? 'N/A'  }}</td>
              <td>{{ $depend_address['depend_address'] ?? 'N/A'  }}</td> 
            </tr>
          </tbody>
        </table>
        <!-- Emergency Detail start  -->
        <h4>Emergency Details</h4>
        <table>
          <thead>
            <tr>
              <th> Name</th>
              <th>Relation</th>
              <th>Date of Birth</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              @php
              $emergencyDetails = json_decode($employee->emergency_details, true) ?? [];
              $emergency_name = isset($emergencyDetails['emergency_name']) && isset($emergency_name[$emergencyDetails['emergency_name']])
              ? $emergency_name[$emergencyDetails['emergency_name']]
              : 'N/A';

              $emergency_relation = isset($emergencyDetails['emergency_relation']) && isset($emergency_relation[$emergencyDetails['emergency_relation']])
              ? $emergency_relation[$emergencyDetails['emergency_relation']]
              : 'N/A';

              $emergency_bitrh_day = isset($emergencyDetails['emergency_bitrh_day']) && isset($emergency_bitrh_day[$emergencyDetails['emergency_bitrh_day']])
              ? $emergency_bitrh_day[$emergencyDetails['emergency_bitrh_day']]
              : 'N/A';
              $emergency_gender = isset($emergencyDetails['emergency_gender']) && isset($emergency_gender[$emergencyDetails['emergency_gender']])
              ? $emergency_gender[$emergencyDetails['emergency_gender']]
              : 'N/A';
              $emergency_phone = isset($emergencyDetails['emergency_phone']) && isset($emergency_phone[$emergencyDetails['emergency_phone']])
              ? $emergency_phone[$emergencyDetails['emergency_phone']]
              : 'N/A';
              $emergency_email = isset($emergencyDetails['emergency_email']) && isset($emergency_email[$emergencyDetails['emergency_email']])
              ? $emergency_email[$emergencyDetails['emergency_email']]
              : 'N/A';
              $emergency_address = isset($emergencyDetails['emergency_address']) && isset($emergency_address[$emergencyDetails['emergency_address']])
              ? $emergency_address[$emergencyDetails['emergency_address']]
              : 'N/A';
            
              @endphp
              <td>{{ $emergency_name['emergency_name'] ?? 'N/A'  }}</td>
              <td>{{ $emergency_relation['emergency_relation'] ?? 'N/A'  }}</td>
              <td>{{ $emergency_bitrh_day['emergency_bitrh_day'] ?? 'N/A'  }}</td>
              <td>{{ $emergency_gender['emergency_gender'] ?? 'N/A'  }}</td>
              <td>{{ $emergency_phone['emergency_phone'] ?? 'N/A'  }}</td>
              <td>{{ $emergency_email['emergency_email'] ?? 'N/A'  }}</td>
              <td>{{ $emergency_address['emergency_address'] ?? 'N/A'  }}</td>
              
            </tr>
          </tbody>
        </table>
        <!-- Nominee Details start  -->
        <h4>Nominee Details</h4>
        <table>
          <thead>
            <tr>
              <th> Statury Item</th>
              <th>Nominee Name</th>
              <th>Relation</th>
              <th>Date of Birth</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              @php
              $nomineeDetails = json_decode($employee->nominee_details, true) ?? [];
              $statury_item = isset($nomineeDetails['statury_item']) && isset($emergency_name[$nomineeDetails['statury_item']])
              ? $statury_item[$nomineeDetails['statury_item']]
              : 'N/A';

              $nominee_name = isset($nomineeDetails['nominee_name']) && isset($nominee_name[$nomineeDetails['nominee_name']])
              ? $nominee_name[$nomineeDetails['nominee_name']]
              : 'N/A';

              $nominee_relation = isset($nomineeDetails['nominee_relation']) && isset($nominee_relation[$nomineeDetails['nominee_relation']])
              ? $nominee_relation[$nomineeDetails['nominee_relation']]
              : 'N/A';
              $nominee_birth = isset($nomineeDetails['nominee_birth']) && isset($nominee_birth[$nomineeDetails['nominee_birth']])
              ? $nominee_birth[$nomineeDetails['nominee_birth']]
              : 'N/A';
              $nominee_percent = isset($nomineeDetails['nominee_percent']) && isset($nominee_percent[$nomineeDetails['nominee_percent']])
              ? $nominee_percent[$nomineeDetails['nominee_percent']]
              : 'N/A';
              @endphp
                 <td>{{ $statury_item['statury_item'] ?? 'N/A'  }}</td>
                 <td>{{ $nominee_name['nominee_name'] ?? 'N/A'  }}</td>
                 <td>{{ $nominee_relation['nominee_relation'] ?? 'N/A'  }}</td>
                 <td>{{ $nominee_birth['nominee_birth'] ?? 'N/A'  }}</td>
                 <td>{{ $nominee_percent['nominee_percent'] ?? 'N/A'  }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    
      <!-- Education quallification start  -->
       <div class="wordexpreance">
        <h2>Education Qualification</h2>
        <table>
          <thead>
            <tr>
              <th>  Qualification</th>
              <th>Passing Year</th>
              <th>Major</th>
              <th>Board</th>
              <th>Institute</th>
              <th>Result</th>
              <th>Duration</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              @php
              $edutactionalDetails = json_decode($employee->edutactional_details, true) ?? [];
              $qualification = isset($edutactionalDetails['qualification']) && isset($qualification[$edutactionalDetails['qualification']])
              ? $qualification[$edutactionalDetails['qualification']]
              : 'N/A';

              $passing_year = isset($edutactionalDetails['passing_year']) && isset($passing_year[$edutactionalDetails['passing_year']])
              ? $passing_year[$edutactionalDetails['passing_year']]
              : 'N/A';

              $major = isset($edutactionalDetails['major']) && isset($major[$edutactionalDetails['major']])
              ? $major[$edutactionalDetails['major']]
              : 'N/A';
              $board = isset($edutactionalDetails['board']) && isset($board[$edutactionalDetails['board']])
              ? $board[$edutactionalDetails['board']]
              : 'N/A';
              $institute = isset($edutactionalDetails['institute']) && isset($institute[$edutactionalDetails['institute']])
              ? $institute[$edutactionalDetails['institute']]
              : 'N/A';
              $result = isset($edutactionalDetails['result']) && isset($result[$edutactionalDetails['result']])
              ? $result[$edutactionalDetails['result']]
              : 'N/A';
              $duration = isset($edutactionalDetails['duration']) && isset($duration[$edutactionalDetails['duration']])
              ? $duration[$edutactionalDetails['duration']]
              : 'N/A';
              $edu_remarks = isset($edu_remarks['depend_address']) && isset($edu_remarks[$edutactionalDetails['edu_remarks']])
              ? $edu_remarks[$edutactionalDetails['edu_remarks']]
              : 'N/A';
            
              @endphp

              <td>{{ $qualification['qualification'] ?? 'N/A'  }}</td>
              <td>{{ $passing_year['passing_year'] ?? 'N/A'  }}</td>
              <td>{{ $major['major'] ?? 'N/A'  }}</td>
              <td>{{ $board['board'] ?? 'N/A'  }}</td>
              <td>{{ $institute['institute'] ?? 'N/A'  }}</td>
              <td>{{ $result['result'] ?? 'N/A'  }}</td>
              <td>{{ $duration['duration'] ?? 'N/A'  }}</td> 
              <td>{{ $edu_remarks['edu_remarks'] ?? 'N/A'  }}</td> 
            </tr>
          </tbody>
        </table>
      </div>
    
       <!-- Training Attended start  -->
       <div class="wordexpreance">
        <h2>Training Attended</h2>
        <table>
          <thead>
            <tr>
              <th>Course Title</th>
              <th>Course Description</th>
              <th>Course Start Date</th>
              <th>Course End Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              @php
              $traningDetails = json_decode($employee->traning_details, true) ?? [];
              $course_title = isset($traningDetails['course_title']) && isset($course_title[$traningDetails['course_title']])
              ? $course_title[$traningDetails['course_title']]
              : 'N/A';

              $course_description = isset($traningDetails['course_description']) && isset($course_description[$traningDetails['course_description']])
              ? $course_description[$traningDetails['course_description']]
              : 'N/A';

              $course_start_date = isset($traningDetails['course_start_date']) && isset($course_start_date[$traningDetails['course_start_date']])
              ? $course_start_date[$traningDetails['course_start_date']]
              : 'N/A';
              $course_end_date = isset($traningDetails['course_end_date']) && isset($course_end_date[$traningDetails['course_end_date']])
              ? $course_end_date[$traningDetails['course_end_date']]
              : 'N/A';
             
              @endphp
                <td>{{ $course_title['course_title'] ?? 'N/A'  }}</td>
                <td>{{ $course_description['course_description'] ?? 'N/A'  }}</td>
                <td>{{ $course_start_date['course_start_date'] ?? 'N/A'  }}</td>
                <td>{{ $course_end_date['course_end_date'] ?? 'N/A'  }}</td>
                
            
            </tr>
          </tbody>
        </table>
      </div>
    
      <!-- Bank Details start  -->
      <div class="wordexpreance">
        <h2>Bank Details</h2>
        <table>
          <thead>
            <tr>
              <th>Bank Name</th>
              <th>Branch Name</th>
              <th>Account Number</th>
              <th>Account Type</th>
              <th>Currency</th>
              <th>Start Date</th>
              <th>Active</th>
              <th>Order</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              @php
              $bankDetails = json_decode($employee->bank_details, true) ?? [];
              $bank_name = isset($bankDetails['bank_name']) && isset($bank_name[$bankDetails['bank_name']])
              ? $bank_name[$bankDetails['bank_name']]
              : 'N/A';

              $branch_name = isset($bankDetails['branch_name']) && isset($branch_name[$bankDetails['branch_name']])
              ? $branch_name[$bankDetails['branch_name']]
              : 'N/A';

              $account_number = isset($bankDetails['account_number']) && isset($account_number[$bankDetails['account_number']])
              ? $account_number[$bankDetails['account_number']]
              : 'N/A';
              $account_type = isset($bankDetails['account_type']) && isset($account_type[$bankDetails['account_type']])
              ? $account_type[$bankDetails['account_type']]
              : 'N/A';
              $currency = isset($bankDetails['currency']) && isset($currency[$bankDetails['currency']])
              ? $currency[$bankDetails['currency']]
              : 'N/A';
              $account_start = isset($bankDetails['account_start']) && isset($account_start[$bankDetails['account_start']])
              ? $account_start[$bankDetails['account_start']]
              : 'N/A';
              $active = isset($bankDetails['active']) && isset($active[$bankDetails['active']])
              ? $active[$bankDetails['active']]
              : 'N/A';
              $bank_order = isset($bankDetails['bank_order']) && isset($bank_order[$bankDetails['bank_order']])
              ? $bank_order[$bankDetails['bank_order']]
              : 'N/A';
              @endphp
                <td>{{ $bank_name['bank_name'] ?? 'N/A'  }}</td>
                <td>{{ $branch_name['branch_name'] ?? 'N/A'  }}</td>
                <td>{{ $account_number['account_number'] ?? 'N/A'  }}</td>
                <td>{{ $account_type['account_type'] ?? 'N/A'  }}</td>
                <td>{{ $currency['currency'] ?? 'N/A'  }}</td>
                <td>{{ $account_start['account_start'] ?? 'N/A'  }}</td>
                <td>{{ $active['active'] ?? 'N/A'  }}</td>
                <td>{{ $bank_order['bank_order'] ?? 'N/A'  }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    
          <!-- Passport Details start  -->
       <div class="wordexpreance">
        <h2>Passport Details</h2>
        <table>
          <thead>
            <tr>
              <th>Article Category</th>
              <th>Date of Issue</th>
              <th>Date of Expire</th>
              <th>Document No</th>
              <th>Country of Origin</th>
              <th>Place of Issue</th>
              <th>Comments</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              @php
              $passportOthers = json_decode($employee->passport_others, true) ?? [];
              $article_category = isset($passportOthers['article_category']) && isset($article_category[$passportOthers['article_category']])
              ? $article_category[$passportOthers['article_category']]
              : 'N/A';

              $passport_issue = isset($passportOthers['passport_issue']) && isset($passport_issue[$passportOthers['passport_issue']])
              ? $passport_issue[$passportOthers['passport_issue']]
              : 'N/A';

              $passport_expire = isset($passportOthers['passport_expire']) && isset($passport_expire[$passportOthers['passport_expire']])
              ? $passport_expire[$passportOthers['passport_expire']]
              : 'N/A';
              $passport_dno = isset($passportOthers['passport_dno']) && isset($passport_dno[$passportOthers['passport_dno']])
              ? $passport_dno[$passportOthers['passport_dno']]
              : 'N/A';
              $country_of_origin = isset($passportOthers['country_of_origin']) && isset($country_of_origin[$passportOthers['country_of_origin']])
              ? $country_of_origin[$passportOthers['country_of_origin']]
              : 'N/A';
              $place_of_issue = isset($passportOthers['place_of_issue']) && isset($place_of_issue[$passportOthers['place_of_issue']])
              ? $place_of_issue[$passportOthers['place_of_issue']]
              : 'N/A';
              $comments = isset($passportOthers['comments']) && isset($comments[$passportOthers['comments']])
              ? $comments[$passportOthers['comments']]
              : 'N/A';
             
              @endphp
                <td>{{ $article_category['article_category'] ?? 'N/A'  }}</td>
                <td>{{ $passport_issue['passport_issue'] ?? 'N/A'  }}</td>
                <td>{{ $passport_expire['passport_expire'] ?? 'N/A'  }}</td>
                <td>{{ $passport_dno['passport_dno'] ?? 'N/A'  }}</td>
                <td>{{ $country_of_origin['country_of_origin'] ?? 'N/A'  }}</td>
                <td>{{ $place_of_issue['place_of_issue'] ?? 'N/A'  }}</td>
                <td>{{ $comments['comments'] ?? 'N/A'  }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    
       <!-- Attachment  start  -->
       <div class="wordexpreance">
        <h2>Attachment Details</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Attachment Type</th>
              <th>Visible To</th>
              <th>Document No</th>
              <th>Submitted Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              @php
              $attachments = json_decode($employee->attachments, true) ?? [];
              $attachment_name = isset($attachments['attachment_name']) && isset($attachment_name[$attachments['attachment_name']])
              ? $attachment_name[$attachments['attachment_name']]
              : 'N/A';

              $attachment_type = isset($attachments['attachment_type']) && isset($attachment_type[$attachments['attachment_type']])
              ? $attachment_type[$attachments['attachment_type']]
              : 'N/A';

              $visible_to = isset($attachments['visible_to']) && isset($visible_to[$attachments['visible_to']])
              ? $visible_to[$attachments['visible_to']]
              : 'N/A';
              $document_no = isset($attachments['document_no']) && isset($document_no[$attachments['document_no']])
              ? $document_no[$attachments['document_no']]
              : 'N/A';
              $submit_date = isset($attachments['submit_date']) && isset($submit_date[$attachments['submit_date']])
              ? $submit_date[$attachments['submit_date']]
              : 'N/A';
             
             
              @endphp
                <td>{{ $attachment_name['attachment_name'] ?? 'N/A'  }}</td>
                <td>{{ $attachment_type['attachment_type'] ?? 'N/A'  }}</td>
                <td>{{ $visible_to['visible_to'] ?? 'N/A'  }}</td>
                <td>{{ $document_no['document_no'] ?? 'N/A'  }}</td>
                <td>{{ $submit_date['submit_date'] ?? 'N/A'  }}</td>
               
            </tr>
          </tbody>
        </table>
      </div>
    
       <!-- Office Item start  -->
       <div class="wordexpreance">
        <h2>Office Item</h2>
        <table>
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Date of Issue</th>
              <th>Returnable Date</th>
              <th>Quantity</th>
              <th>Model</th>
              <th>Condition</th>
              <th>Serial Numbere</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            <tr>

               @php
              $officeItems = json_decode($employee->office_items, true) ?? [];
              $office_item_name = isset($officeItems['office_item_name']) && isset($office_item_name[$officeItems['office_item_name']])
              ? $office_item_name[$officeItems['office_item_name']]
              : 'N/A';

              $office_date_issue = isset($officeItems['office_date_issue']) && isset($office_date_issue[$officeItems['office_date_issue']])
              ? $office_date_issue[$officeItems['office_date_issue']]
              : 'N/A';

              $office_returnable_date = isset($office_returnable_date['visible_to']) && isset($office_returnable_date[$officeItems['office_returnable_date']])
              ? $office_returnable_date[$officeItems['office_returnable_date']]
              : 'N/A';
              $quantity = isset($officeItems['quantity']) && isset($quantity[$officeItems['quantity']])
              ? $quantity[$officeItems['quantity']]
              : 'N/A';
              $model = isset($officeItems['model']) && isset($model[$officeItems['model']])
              ? $model[$officeItems['model']]
              : 'N/A';
              $condition = isset($officeItems['condition']) && isset($condition[$officeItems['condition']])
              ? $condition[$officeItems['condition']]
              : 'N/A';
             
              $serial_number = isset($officeItems['serial_number']) && isset($serial_number[$officeItems['serial_number']])
              ? $serial_number[$officeItems['serial_number']]
              : 'N/A';
              $remarks = isset($officeItems['remarks']) && isset($remarks[$officeItems['remarks']])
              ? $remarks[$officeItems['remarks']]
              : 'N/A';
             
             
             
              @endphp
                <td>{{ $office_item_name['office_item_name'] ?? 'N/A'  }}</td>
                <td>{{ $office_date_issue['office_date_issue'] ?? 'N/A'  }}</td>
                <td>{{ $office_returnable_date['office_returnable_date'] ?? 'N/A'  }}</td>
                <td>{{ $quantity['quantity'] ?? 'N/A'  }}</td>
                <td>{{ $model['model'] ?? 'N/A'  }}</td>
                <td>{{ $condition['condition'] ?? 'N/A'  }}</td>
                <td>{{ $serial_number['serial_number'] ?? 'N/A'  }}</td>
                <td>{{ $remarks['remarks'] ?? 'N/A'  }}</td>
               
            </tr>
          </tbody>
        </table>
      </div>
    
       <!-- Reporting Hierarchy  start  -->
       <div class="wordexpreance">
        <h2>Reporting Hierarchy</h2>
        <table>
          <thead>
            <tr>
              <th>Direct Subordinates</th>
              <th>Indirect Subordinates</th>
              <th>Direct/Indirect Supervisors</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              {{-- @php
              $bankDetails = json_decode($employee->bank_details, true) ?? [];
              $bank_name = isset($bankDetails['bank_name']) && isset($bank_name[$bankDetails['bank_name']])
              ? $bank_name[$bankDetails['bank_name']]
              : 'N/A';

              $branch_name = isset($bankDetails['branch_name']) && isset($branch_name[$bankDetails['branch_name']])
              ? $branch_name[$bankDetails['branch_name']]
              : 'N/A';

              $account_number = isset($bankDetails['account_number']) && isset($account_number[$bankDetails['account_number']])
              ? $account_number[$bankDetails['account_number']]
              : 'N/A';
             
           
              @endphp
                <td>{{ $bank_name['bank_name'] ?? 'N/A'  }}</td>
                <td>{{ $branch_name['branch_name'] ?? 'N/A'  }}</td>
                <td>{{ $account_number['account_number'] ?? 'N/A'  }}</td>
                --}}
              <td>N/A</td>
              <td>N/A</td>
              <td>N/A</td>
            </tr>
          </tbody>
        </table>
      </div>
     </section> 
 <footer>&copy; HR Lounge - Developed by <a href="https://aaconsultingtech.com/"> <strong class="footerclr">A & A Consulting Limited </a> </strong></footer>
</body>
</html>
