<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Permission\Models\Permission;

class Package extends Model
{
    use HasFactory, SoftDeletes;

    protected $guarded = [''];

    public function user()
    {
        return $this->hasMany(User::class);
    }

    public function permissions(): BelongsToMany
    {
        return $this->belongsToMany(Permission::class, 'package_permission', 'package_id', 'permission_id');
    }

    public function clients()
    {
        return $this->hasMany(Client::class, 'package_id');
    }
}
