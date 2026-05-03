<?php

namespace App\Models\attendance;

use App\Models\admin\Employee;
use App\Models\Client;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ShiftEmployee extends Model
{
    use HasFactory, SoftDeletes;
    protected $table = 'shift_employees';
    protected $guarded = [''];

    public function shiftGroup()
    {
        return $this->belongsTo(Shift_group::class, 'shift_group_id');
    }

    public function shift()
    {
        return $this->belongsTo(Shift::class, 'shift_id');
    }

    public function employee()
    {
        return $this->belongsTo(Employee::class, 'employee_id', 'id');
    }
    // public function client()
    // {
    //     return $this->belongsTo(Client::class, 'client_id', 'id');
    // }
    
}
