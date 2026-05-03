<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateCostRequest extends FormRequest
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
        return [
            'cost_name' => 'required',
            'cost_description' => 'string',
            'status' => '',
        ];
    }

    public function messages()
    {
        return [
            'cost_name.required' => 'The cost_name field is required.',
            'cost_description.string' => 'The field must be a string.',
        ];
    }
}
