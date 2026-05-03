<?php

namespace App\Models\admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class City extends Model
{
    use HasFactory;
    protected $guarded = [''];
    public function state(){
        return $this->belongsTo(State::class,'state');
    }
    public function country(){
        return $this->belongsTo(Country::class,'country_id');
    }
    public function employees()
    {
        return $this->hasMany(Employee::class);
    }
}
