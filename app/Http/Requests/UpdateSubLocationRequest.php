<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSubLocationRequest extends FormRequest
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
    public function rules(): array
    {
        // child_cat_id,location_id,head_of_sub_location,description

        return [
            'location_id' => 'required',
            'status' => '',
        ];
    }

    public function messages()
    {
        return [
            'location_id.required' => 'The  field is required.',
        ];
    }
}
