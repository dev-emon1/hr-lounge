<?php

namespace App\Models\admin;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class SubLocation extends Model
{
    use HasFactory, SoftDeletes;

    protected $guarded = [''];

    public function location(){
        return $this->belongsTo(Location::class, 'location_id');
    }
    public function username(){
        return $this->belongsTo(User::class,'head_of_sub_location');
    }
}
