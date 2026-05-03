<?php

namespace App\Models\leave;

use App\Models\daytype\DayType;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class HolidayCalendar extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'holiday_calendars';
    protected $fillable = [
        'leave_year_id',
        'calendar_group_id',
        'day_type_id',
        'holidays',
        'is_active',
        'created_by',
    ];

    // protected $casts = [
    //     'holidays' => 'array',
    //     'is_active' => 'boolean',
    // ];

    public function leaveYear()
    {
        return $this->belongsTo(LeaveYear::class, 'leave_year_id');
    }

    public function calendarGroup()
    {
        return $this->belongsTo(CalendarGroup::class, 'calendar_group_id');
    }

    public function dayType()
    {
        return $this->belongsTo(HolidayType::class, 'day_type_id');
    }
}

