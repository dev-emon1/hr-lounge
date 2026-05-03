<?php

namespace App\Models\attendance;

use App\Models\attendance\Shift;
use App\Models\attendance\Shift_group;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ShiftSchedule extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = []; // or use $fillable

    protected $casts = [
        // 'schedule_days' => 'array',
        'total_hrs'=> 'array',
        'off_days' => 'array',
    ];

    public function shiftGroup()
    {
        return $this->belongsTo(Shift_group::class, 'shiftGroup_id');
    }

    public function shift()
    {
        return $this->belongsTo(Shift::class, 'shift_id');
    }
}
