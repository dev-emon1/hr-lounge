<?php

namespace App\Models\leave;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LeavePolicy extends Model
{
    use HasFactory; //SoftDeletes ;
    protected $guarded = [];

    // public function leaveTypes()
    // {
    //     return $this->hasMany(LeaveType::class, 'leave_policy_id');
    // }
    public function leaveType()
    {
        return $this->hasMany(LeaveType::class, 'leave_policy_id');
    }
}
