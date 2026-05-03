<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link href="{{ asset('assets/css/app.min.css') }}" rel="stylesheet" type="text/css" id="app-style" />
</head>
<body>
<div class="row d-flex" id="employee-info">
    <div class="col-md-12 d-none d-md-block">
        <div class="row">
            <div class="card p-2">
                <p class="h3 bg-light p-2 text-center">
                    General Information
                </p>
                <div class="row p-2">
                    <div class="col-md-6 d-flex">
                        <div class="col-md-5">
                            <p><label>Salutation</label></p>
                            <p><label>Full Name</label></p>
                            <p><label>Religion</label></p>
                            <p><label>Gender</label></p>
                            <p><label>Age</label></p>
                            <p><label>Date of Birth</label></p>
                        </div>
                        <div class="col-md-6">
                            <p><b class="px-2">:</b> {{ $employee->salutation ? $employee->salutation->name : 'N/A' }}</p>
                            <p><b class="px-2">:</b> {{ $employee->first_name ? $employee->first_name . ' ' . $employee->last_name : 'N/A' }}</p>
                            <p><b class="px-2">:</b> {{ $employee->religion ? $employee->religion->name : 'N/A' }}</p>
                            <p><b class="px-2">:</b> {{ $employee->gender ? $employee->gender->name : 'N/A' }}</p>
                            <p><b class="px-2">:</b> {{ $employee->age ? $employee->age : 'N/A' }}</p>
                            <p><b class="px-2">:</b> {{ $employee->date_of_birth }}</p>
                        </div>
                    </div>
                    <div class="col-md-6 d-flex">
                        <div class="col-md-5">
                            <p><label>NID Number</label></p>
                            <p><label>Nationality</label></p>
                            <p><label>TIN Certificate</label></p>
                            <p><label>Blood Group</label></p>
                            <p><label>Marital Status</label></p>
                            <p><label>Signature</label></p>
                        </div>
                        <div class="col-md-6">
                            <p><b class="px-2">:</b> {{ $employee->nid_number ? $employee->nid_number : 'N/A' }}</p>
                            <p><b class="px-2">:</b> {{ $employee->nationality ? $employee->nationality->name : 'N/A' }}</p>
                            <p><b class="px-2">:</b> {{ $employee->tin_no ? $employee->tin_no : 'N/A' }}</p>
                            <p><b class="px-2">:</b> {{ $employee->blood ? $employee->blood->name : 'N/A' }}</p>
                            <p><b class="px-2">:</b> {{ $employee->marital ? $employee->marital->name : 'N/A' }}</p>
                            <p id="signature">
                                <b class="px-2">:</b>
                                <img src="{{ $employee->signature ? asset('images/employee/signature/' . $employee->signature) : 'N/A' }}" alt="signature"/>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
</body>
</html>