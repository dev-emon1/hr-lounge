<?php

namespace App\Models\attendance;

use App\Models\admin\CompanyHierarchy;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Shift extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];

    public function company()
    {
        return $this->belongsTo(CompanyHierarchy::class, 'company_id');
    }

    public function shiftGroup()
    {
        return $this->belongsTo(Shift_group::class, 'id');
    }

    public function hierarchy()
    {
        return $this->belongsTo(CompanyHierarchy::class, 'hierarchy_id');
    }
    public function getBreaksAttribute()
    {
        // Decode the 'breaks' JSON field
        $breakIds = json_decode($this->attributes['breaks'])->break_id ?? [];

        // Return related ShiftBreaks based on the break_ids
        return ShiftBreak::whereIn('id', $breakIds)->get();
    }


}
 