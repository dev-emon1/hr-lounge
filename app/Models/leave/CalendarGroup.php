<?php

namespace App\Models\leave;

use App\Models\daytype\DayType;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class CalendarGroup extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];

    protected $casts = [
        'weekend_days' => 'array',
    ];

    public function dayTypes()
    {
        return $this->belongsTo(HolidayType::class); // Adjust if it's a different relationship type
    }

    // public function dayTypes()
    // {
    //     return $this->hasMany(DayType::class, 'calendar_group_id');
    // }
}
