<?php

namespace App\Models\attendance;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Shift_group extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];

    public function shifts()
    {
        return $this->hasMany(Shift::class, 'shift_group_id');
    }
}
