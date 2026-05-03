<?php

namespace App\Models\leave;

use App\Models\daytype\DayType;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LeaveType extends Model
{
    use HasFactory; //SoftDeletes ;
    protected $guarded = [];
    protected $casts = [
        'day_type_id' => 'array',
    ];

    public function policy()
    {
        return $this->belongsTo(LeavePolicy::class, 'leave_policy_id');
    }
    public function dayType()
    {
        return $this->belongsTo(DayType::class, 'day_type_id');
    }
}
