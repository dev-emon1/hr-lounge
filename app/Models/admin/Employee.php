<?php

namespace App\Models\admin;

use App\Models\attendance\ShiftEmployee;
use App\Models\employee\Reporting;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Employee extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];


    protected $casts = [
        'employee_details' => 'array',
        'workstation_details' => 'array',
    ];
    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function designation()
    {
        // Access the designation_id from the JSON column
        return $this->hasOne(Designation::class, 'id', 'employee_details->designation_id');
    }
    // app/Models/admin/Employee.php

    public function getDesignationIdAttribute()
    {
        return $this->employee_details['designation_id'] ?? null;
    }

    public function reporting()
    {
        return $this->hasMany(Reporting::class, 'employee_id');
    }

    public function deparment()
    {
        return $this->belongsTo(CompanyHierarchy::class);
    }


    public function country()
    {
        return $this->belongsTo(Country::class);
    }

    public function state()
    {
        return $this->belongsTo(State::class);
    }

    public function city()
    {
        return $this->belongsTo(City::class);
    }
    public function salutation()
    {
        return $this->belongsTo(Salutation::class);
    }
    public function relation()
    {
        return $this->belongsTo(Relation::class);
    }
    public function gender()
    {
        return $this->belongsTo(Gender::class);
    }
    public function nationality()
    {
        return $this->belongsTo(Nationality::class);
    }
    public function religion()
    {
        return $this->belongsTo(Religion::class);
    }
    public function blood()
    {
        return $this->belongsTo(Blood::class);
    }
    public function marital()
    {
        return $this->belongsTo(Marital::class);
    }
    public function ctitle()
    {
        return $this->belongsTo(Ctitle::class, 'ctitle_id');
    }
    // Employee Model

    public function shiftEmployees()
    {
        return $this->hasMany(ShiftEmployee::class, 'employee_id', 'id');
    }

    public function leaveEntitlements()
    {
        return $this->belongsToMany(
            \App\Models\leave\LeaveEntitlement::class,
            'leave_entitlement_employee',
            'employee_id',
            'leave_entitlement_id'
        );
    }
}
