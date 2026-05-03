<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Employee Information</title>
    <style>   
               header{
              text-align: center;
              margin: 0px;
              background-color:#f4f4f4;
  
           }
           header h4{
            padding: 8px 0px;
            margin: 0;;
           }
           header h1{
            margin: 0;
           }
              .container {
                  /* width: 100%;
                  max-width: 1200px; */
                  margin: 0px;
                  background-color: #f7f4f4c2;
                  padding: 20px 20px;
                  border-radius: 8px;
                  box-shadow: 0 0 10px rgba(27, 26, 26, 0.1);
              }
      
              h2 {
                  background-color: #efefef;
                  text-align: center;
                  padding: 3px 0px;
                border: 2px solid #e5e5e5;
                margin: 10px 0px 0px 0px;
                font-size: 17px;
              }
      
              .generalTable{
            text-align: left;
            margin-top: 8px;
            padding-left: 18px;
        }
        .tdspace{
          padding-right: 4px;
        }  
    .generalTable th, .generalTable td{
      border: none;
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
      padding-top: 14px;
        font-size: 13px;
        margin: 0;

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
    text-align: center;
    border: 1px solid #ddd;
    }
    table th {
        font-size: 13px;
    }
    table td {
    font-size: 12px;
    }
    footer{
    text-align: center;
    border-top: 5px double #e5e5e5;
    padding: 20px 0px 10px 0px;
    }
    .footerclr{
    color: blue;
    }
/* General Print Styles */
@media print {
    .container {
            background-color: #f7f4f4c2;
            box-shadow: 0 0 10px rgba(27, 26, 26, 0.1);
            padding: 0px!important
        }
        .wordexpreance h4{
        padding-left: 20px
    }
    /* Make tables print-friendly */
    table {
        width: 100%;
        /* border-collapse:none!important; */
     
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

    /* Ensure large tables break properly */
    tr {
        page-break-inside: avoid;
    }

    /* Handle multi-page tables */
    thead {
        display: table-header-group;
    }

    tfoot {
        display: table-footer-group;
    }

    /* Improve spacing */
    h1, h2, h3 {
        page-break-after: avoid;
    }
    
    /* Hide extra spacing or empty data */
    td:empty::after {
        content: "-"; /* Show a dash instead of blank space */
    }

   
  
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
        page-break-inside: auto;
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

/* // Large devices (desktops, 992px and up) */
@media (min-width: 992px) { 
    .container {
            background-color: #f7f4f4c2;

            border-radius: 8px;
            box-shadow: 0 0 10px rgba(27, 26, 26, 0.1);
        }
        table {
        width: 100%;
        border-collapse: collapse;
        page-break-inside: auto;
    }
}


    </style>
</head>
<body>
    <header>
        <h1>Employee Profile</h1>
        {{-- <h4>Company Name :</h4>
        <h4>Designation:  {{$employee->designation }}</h4> --}}
        <h4>Employee ID :  {{$employee->employee_id }}</h4>
    </header>
    <section class="container">
        <!-- general information start  -->
        <h2>General Information</h2>
        <div style="overflow-x:auto;"> 
          <table class="generalTable">
              <tbody>
                  <tr>
                      <th>Salutation</th>
                      <td><span class="tdspace">:</span>{{ $employee->salutation_name }}</td>    
                      <th>NID Number</th>
                      <td><span class="tdspace">:</span>{{$employee->nid_number }}</td>  
                     
                  </tr>
                  <tr>
                      <th> Full Name</th>
                      <td><span class="tdspace">:</span>{{ trim($employee->first_name . ' ' . $employee->last_name) }}</td>
                      <th>Nationality</th>
                      <td><span class="tdspace">:</span>{{ $employee->nationality }}</td>
                  </tr>
                  <tr>
                      <th> Religion</th>
                      <td><span class="tdspace">:</span>{{ $employee->religion }}</td>
                      <th> TIN Certificate</th>
                      <td><span class="tdspace">:</span>{{ $employee->tin_no ?? 'N/A' }}</td>
                  </tr>
                  <tr>
                      <th>Gender</th>
                       <td><span class="tdspace">:</span>{{ $employee->gender ?? 'N/A'  }}</td>
                      <th>Blood Group</th>
                      <td><span class="tdspace">:</span> {{ $employee->blood ?? 'N/A'  }}</td>
                  </tr>
                  <tr>
                      <th> Age</th>
                      <td><span class="tdspace">:</span>{{ $employee->age ?? 'N/A' }}</td>
                      <th> Marital Status</th>
                     
                      <td><span class="tdspace">:</span>{{ $employee->marital ?? 'N/A'  }}</td>
                  </tr>
                  <tr>
                      <th> Date of Birth</th>
                      <td><span class="tdspace">:</span>{{ $employee->date_of_birth?? 'N/A' }}</td>
                      <th>Signature</th>
                      <td class="signature">
                        <span class="tdspace">:</span> <img src="{{ $employee->signature ? '/images/employee/signature/' . $employee->signature : 'N/A' }}" alt="Signature" width="100" />
                      </td>
                  </tr>
              </tbody>
          </table>
      </div>
      
      <!-- Personal Address start -->
      <h2>Personal Address</h2>
      <div>
        {{-- <div class="personaladHeading">
          <p class="present">Present Address</p>
          <p class="permanent">Permanent Address</p>
         </div>  --}}
          <table class="generalTable">
              <tbody>
                  @php
                      $preAddress = json_decode($employee->present_address, true) ?? [];
                      $perAddress = json_decode($employee->permanent_address, true) ?? [];
                  @endphp
                  <tr>
                      <th>Country</th>
                      <td><span class="tdspace">:</span>{{ $countries[$preAddress['country_id']] ?? 'N/A' }}</td>
                      <th>Country</th>
                      <td><span class="tdspace">:</span>{{ $countries[$perAddress['country_id']] ?? 'N/A' }}</td>
                  </tr>
                  <tr>
                      <th>State</th>
                      <td><span class="tdspace">:</span>{{ $states[$preAddress['state_id']] ?? 'N/A' }}</td>
                      <th>State</th>
                      <td><span class="tdspace">:</span>{{ $states[$perAddress['state_id']] ?? 'N/A' }}</td>
                  </tr>
                  <tr>
                      <th> City</th>
                      <td><span class="tdspace">:</span>{{ $cities[$preAddress['city_id']] ?? 'N/A' }}</td>
                      <th> City</th>
                      <td><span class="tdspace">:</span>{{ $cities[$perAddress['city_id']] ?? 'N/A' }}</td>
                  </tr>
                  <tr>
                      <th>Zip Code  </th>
                      <td><span class="tdspace">:</span>{{ $preAddress['pre_zip'] ?? 'N/A'  }}</td>
                      <th>Zip Code  </th>
                      <td><span class="tdspace">:</span>{{ $perAddress['per_zip'] ?? 'N/A'  }}</td>
                  </tr>
              </tbody>
          </table>
      </div>
      
      <!-- Official Contact start -->
      <h2>Official Contact</h2>
      <div> 
      <table class="generalTable">
        <tbody>
           @php
           $official_contacts = json_decode($employee->official_contacts, true) ?? [];
          @endphp
            <tr>
                <th>General Line  </th>
                <td><span class="tdspace">:</span>{{ $official_contacts['generale_line'] ?? 'N/A'  }}</td>
                <th>Email</th>
                <td><span class="tdspace">:</span>{{ $official_contacts['ofice_email'] ?? 'N/A'  }}</td>
            </tr>
            
            <tr>
                <th>DirectLine/Extention  </th>
                <td><span class="tdspace">:</span>{{ $official_contacts['ofice_email'] ?? 'N/A'  }}</td>
                <th>Mobile</th>
                <td><span class="tdspace">:</span>{{ $official_contacts['mobile'] ?? 'N/A'  }}</td>
            </tr>
        </tbody>
    </table>
  </div> 
        <!-- Official Contact end  -->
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
              @foreach ($employee->work_experiences as $experience)
              <tr>
                  <td>{{ $experience['company_name'] }}</td>
                  <td>{{ $experience['designation'] }}</td>
                  <td>{{ $experience['department'] }}</td>
                  <td>{{ $experience['from_date'] }}</td>
                  <td>{{ $experience['to_date'] }}</td>
                  <td>{{ $experience['salary'] }}</td>
                  <td>{{ $experience['reason'] }}</td>
                  <td>{{ $experience['company_address'] }}</td>
              </tr>
              @endforeach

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
          @foreach ($employee->dependent_details as $dependent_detail)
          <tr>
            {{-- <td>:{{ $countries[$preAddress['country_id']] ?? 'N/A' }}</td> --}}
            <td>{{ $dependent_detail['depend_name'] ?? 'N/A'  }}</td>
            <td>{{ $dependent_detail['depend_relation'] ?? 'N/A'  }}</td>
            <td>{{ $dependent_detail['depend_bitrh_day'] ?? 'N/A'  }}</td>
           
            {{-- <td>{{ $employee->gender ?? 'N/A'  }}</td> --}}
            <td>{{$dependent_detail['gender_id'] ?? 'N/A'  }}</td>
            <td>{{ $dependent_detail['depend_phone'] ?? 'N/A'  }}</td>
            <td>{{ $dependent_detail['depend_email'] ?? 'N/A'  }}</td>
            <td>{{ $dependent_detail['depend_address'] ?? 'N/A'  }}</td> 
          </tr>
          @endforeach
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
          @foreach ($employee->emergency_details as $emergency_detail)
          <tr>
            <td>{{ $emergency_detail['emergency_name'] ?? 'N/A'  }}</td>
            <td>{{ $emergency_detail['emergency_relation'] ?? 'N/A'  }}</td>
            <td>{{ $emergency_detail['emergency_bitrh_day'] ?? 'N/A'  }}</td>
            <td>{{ $emergency_detail['emergency_gender'] ?? 'N/A'  }}</td>
            <td>{{ $emergency_detail['emergency_phone'] ?? 'N/A'  }}</td>
            <td>{{ $emergency_detail['emergency_email'] ?? 'N/A'  }}</td>
            <td>{{ $emergency_detail['emergency_address'] ?? 'N/A'  }}</td>
            
          </tr>
          @endforeach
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
          @foreach ($employee->nominee_details as $nominee_detail )
          <tr>
               <td>{{ $nominee_detail['statury_item'] ?? 'N/A'  }}</td>
               <td>{{ $nominee_detail['nominee_name'] ?? 'N/A'  }}</td>
               <td>{{ $nominee_detail['nominee_relation'] ?? 'N/A'  }}</td>
               <td>{{ $nominee_detail['nominee_birth'] ?? 'N/A'  }}</td>
               <td>{{ $nominee_detail['nominee_percent'] ?? 'N/A'  }}</td>
          </tr>
          @endforeach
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
        @foreach ($employee->edutactionalDetails as $edutactionalDetail)
        <tr>
          <td>{{ $edutactionalDetail['qualification'] ?? 'N/A'  }}</td>
          <td>{{ $edutactionalDetail['passing_year'] ?? 'N/A'  }}</td>
          <td>{{ $edutactionalDetail['major'] ?? 'N/A'  }}</td>
          <td>{{ $edutactionalDetail['board'] ?? 'N/A'  }}</td>
          <td>{{ $edutactionalDetail['institute'] ?? 'N/A'  }}</td>
          <td>{{ $edutactionalDetail['result'] ?? 'N/A'  }}</td>
          <td>{{ $edutactionalDetail['duration'] ?? 'N/A'  }}</td> 
          <td>{{ $edutactionalDetail['edu_remarks'] ?? 'N/A'  }}</td> 
        </tr>
        @endforeach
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
        @foreach ($employee->traning_details as $traning_detail)
        <tr>
            <td>{{ $traning_detail['course_title'] ?? 'N/A'  }}</td>
            <td>{{ $traning_detail['course_description'] ?? 'N/A'  }}</td>
            <td>{{ $traning_detail['course_start_date'] ?? 'N/A'  }}</td>
            <td>{{ $traning_detail['course_end_date'] ?? 'N/A'  }}</td>
        </tr>
        @endforeach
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
        @foreach ($employee->bankDetails as $bankDetail)
        <tr>
            <td>{{ $bankDetail['bank_name'] ?? 'N/A'  }}</td>
            <td>{{ $bankDetail['branch_name'] ?? 'N/A'  }}</td>
            <td>{{ $bankDetail['account_number'] ?? 'N/A'  }}</td>
            <td>{{ $bankDetail['account_type'] ?? 'N/A'  }}</td>
            <td>{{ $bankDetail['currency'] ?? 'N/A'  }}</td>
            <td>{{ $bankDetail['account_start'] ?? 'N/A'  }}</td>
            <td>{{ $bankDetail['active'] ?? 'N/A'  }}</td>
            <td>{{ $bankDetail['bank_order'] ?? 'N/A'  }}</td>
        </tr>
        @endforeach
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
        @foreach ($employee->passportOthers as $passportOthers)
        <tr>
            <td>{{ $passportOthers['article_category'] ?? 'N/A'  }}</td>
            <td>{{ $passportOthers['passport_issue'] ?? 'N/A'  }}</td>
            <td>{{ $passportOthers['passport_expire'] ?? 'N/A'  }}</td>
            <td>{{ $passportOthers['passport_dno'] ?? 'N/A'  }}</td>
            <td>{{ $passportOthers['country_of_origin'] ?? 'N/A'  }}</td>
            <td>{{ $passportOthers['place_of_issue'] ?? 'N/A'  }}</td>
            <td>{{ $passportOthers['comments'] ?? 'N/A'  }}</td>
        </tr>
        @endforeach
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
        @foreach ($employee->attachments as $attachments)
        <tr>
            <td>{{ $attachments['attachment_name'] ?? 'N/A'  }}</td>
            <td>{{ $attachments['attachment_type'] ?? 'N/A'  }}</td>
            <td>{{ $attachments['visible_to'] ?? 'N/A'  }}</td>
            <td>{{ $attachments['document_no'] ?? 'N/A'  }}</td>
            <td>{{ $attachments['submit_date'] ?? 'N/A'  }}</td>   
        </tr>
        @endforeach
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
            @foreach($employee->officeItems as $officeItem)
            <tr>
                <td>{{ $officeItem['office_item_name'] ?? 'N/A'  }}</td>
                <td>{{ $officeItem['office_date_issue'] ?? 'N/A'  }}</td>
                <td>{{ $officeItem['office_returnable_date'] ?? 'N/A'  }}</td>
                <td>{{ $officeItem['quantity'] ?? 'N/A'  }}</td>
                <td>{{ $officeItem['model'] ?? 'N/A'  }}</td>
                <td>{{ $officeItem['condition'] ?? 'N/A'  }}</td>
                <td>{{ $officeItem['serial_number'] ?? 'N/A'  }}</td>  
                <td>{{ $officeItem['remarks'] ?? 'N/A'  }}</td>
            </tr>
            @endforeach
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
              @if(!empty($employee->supervisors))
                <td>{{ implode(', ', $employee->supervisors) }}</td>
              @else
                  No Assigned
              @endif
              @if(!empty($employee->indirect))
                <td>{{ implode(', ', $employee->indirect) }}</td>
              @else
                  No Assigned
              @endif
              @if(!empty($employee->direct))
                <td>{{ implode(', ', $employee->direct) }}</td>
              @else
                  No Assigned
              @endif
            </tr>
          </tbody>
        </table>
      </div>


     </section> 
 <footer>&copy; HR Lounge - Developed by <a href="https://aaconsultingtech.com/"> <strong class="footerclr">A & A Consulting Limited </a> </strong></footer>
</body>
</html>
