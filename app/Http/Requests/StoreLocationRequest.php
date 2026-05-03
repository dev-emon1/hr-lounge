<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreLocationRequest extends FormRequest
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
    // child_cat_id, location_name, abbreviation, telephone, fax, email, url, address, country_id,state_id, city_id,time_zone_id , head, title_of_head, administrator, logo,

    public function rules(): array
    {
        return [
            'location_name' => 'required',
            'country_id' => 'required',
            'state_id' => 'required',
            'abbreviation' => 'string',
            'email' => 'email',
            'status' => '',
        ];
    }

    public function messages()
    {
        return [
            'location_name.required' => 'The  field is required.',
            'country_id.required' => 'The field is required.',
            'state_id.required' => 'The field is required.',
            'abbreviation.string' => 'The name field must be a string.',
            'email.email' => 'The name field must be a string.',
        ];
    }
}
