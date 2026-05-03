<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RequestCompanyHierarchy extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    // childcat_id, company_definition_id, hierarchy_name, abbreviation, telephone,fax, email, url, address,head, title_of_head, administrator,additional_roles, country_id, location_id, logo,header_img,footer_img,geofence,classification,top_level, cost_name,cost_description, status

    public function rules(): array
    {
        return [
            'company_definition_id' => 'required|numeric',
            'hierarchy_name' => 'required | string |max:100',
        ];
    }

    public function messages()
    {
        return [
            'company_definition_id.required' => 'The company_definition_id field is required.',
            'company_definition_id.numeric' => 'The company_definition_id field must be a string.',

            'hierarchy_name.required' => 'The name field is required.',
            'hierarchy_name.string' => 'The name field must be a string.',
            'hierarchy_name.max' => 'The name field must not exceed 100 characters.',
        ];
    }
}
