<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class SearchController extends Controller
{
    public function index(Request $request)
    {
        $query = $request->input('query');
        $model = $request->input('model');
        $results = [];

        if ($model) {
            $modelClass = 'app/Models/admin/CompanyDefinition.php' . $model;
            if (class_exists($modelClass)) {
                $results = $modelClass::search($query)->get();
            }
        }

        return Inertia::render('Search/Search', [
            'results' => $results,
            'query' => $query,
            'model' => $model,
        ]);
    }
}
