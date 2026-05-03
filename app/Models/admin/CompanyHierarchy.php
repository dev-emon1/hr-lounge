<?php

namespace App\Models\admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;


class CompanyHierarchy extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];

    public function companydef()
    {
        return $this->belongsTo(CompanyDefinition::class, 'company_definition_id');
    }
    
    // Define the self-referencing relationship
    public function parent()
    {
        return $this->belongsTo(CompanyHierarchy::class, 'upper_label');
    }

    // If you want the reverse (to get all children of a hierarchy entry)
    public function children()
    {
        return $this->hasMany(CompanyHierarchy::class, 'upper_label');
    }
    public function helps(){
        return $this->belongsTo(Help::class,'childcat_id');
    }

    
}
