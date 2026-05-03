<?php

namespace App\Models\admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Laravel\Scout\Attributes\SearchUsingFullText;
use Laravel\Scout\Attributes\SearchUsingPrefix;

class CompanyDefinition extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];

    public function companyHierarchy()
    {
        return $this->hasMany(CompanyHierarchy::class, 'company_definition_id');
    }

    public function searchableAs()
    {
        return 'CompanyDefinition_index';
    }



    /**
     * Get the indexable data array for the model.
     *
     * @return array<string, mixed>
     */

    public function toSearchableArray(): array
    {
        return [
            'id' => $this->id,
            'label_name' => $this->label_name,
        ];
    }
}
