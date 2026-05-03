<?php

namespace App\Models\admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Country extends Model
{
    use HasFactory;
    protected $guarded = [''];
    public function state(){
        return $this->hasMany(State::class,'country_id');
    }
    public function employees()
    {
        return $this->hasMany(Employee::class);
    }
}
