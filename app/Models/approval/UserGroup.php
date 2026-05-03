<?php

namespace App\Models\approval;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class UserGroup extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];
    public function users()
    {
        return $this->belongsToMany(User::class, 'group_user')
            ->withTimestamps()
            ->withPivot('status', 'created_by', 'updated_by', 'deleted_by');
    }
}
