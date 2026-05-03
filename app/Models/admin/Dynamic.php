<?php

namespace App\Models\admin;

use App\Models\Category;
use App\Models\Childcat;
use App\Models\Subcategory;
use App\Models\Subchildcat;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Dynamic extends Model
{
    use HasFactory, SoftDeletes;
    protected $guarded = [''];
    // public function category()
    // {
    //     return $this->belongsTo(Category::class,'cat_id');
    // }
    // public function subcategory()
    // {
    //     return $this->belongsTo(Subcategory::class,'subcat_id');
    // }
    // public function childcategory()
    // {
    //     return $this->belongsTo(Childcat::class,'childcat_id');
    // }
    // public function subchildcategory()
    // {
    //     return $this->belongsTo(Subchildcat::class,'subchildcat_id');
    // }
}
