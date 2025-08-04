<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreUpdateProductSalesRequest extends FormRequest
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
            'product_name' => 'required|string|max:255',
            'q1_sales' => 'required|numeric|min:0|decimal:0,2',
            'q2_sales' => 'required|numeric|min:0|decimal:0,2',
            'q3_sales' => 'required|numeric|min:0|decimal:0,2',
            'q4_sales' => 'required|numeric|min:0|decimal:0,2',
            'target' => 'required|numeric|min:0|decimal:0,2',
        ];
    }
}
