<?php

namespace App\Http\Controllers;

use App\Models\Sale;
use Illuminate\Http\Request; // Assuming you have a Sale model
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreUpdateProductSalesRequest; // Assuming you have a request class for validation

class SaleController extends Controller
{
    //returns all sales
    public function index()
    {   
        // Get all sales from the database
         $sales = Sale::all();
         //if there are no sales, return an empty message with a 200 OK status
        if ($sales->isEmpty()) {
            return response()->json(['message' => 'No sales found'], 200);
        }
         return response()->json($sales);   
    }
    //returns a single sale
    public function show($id)
    {
        // Validate the ID
        if (!is_numeric($id) || $id <= 0  ) {
            return response()->json(['message' => 'Invalid sale ID'], 400);
        }
        // Find the sale by ID
        $sale = Sale::find($id);
        if (!$sale) {
            return response()->json(['message' => 'Sale not found'], 404);
        }
        // Return the sale data with a 200 OK status
        return response()->json($sale);
    }
    
    //creates a new sale
    public function store(StoreUpdateProductSalesRequest $request)
    {
        //get the validated data from the request
        $validatedData = $request->validated();
        $sale = Sale::create($validatedData);
        // Return the created sale with a 201 Created status with a message created successfully
        return response()->json(['message' => 'Sale created successfully', 'sale' => $sale], 201);
    }

    //updates an existing sale
    public function update(StoreUpdateProductSalesRequest $request, $id)
    {
        // Validate the ID
        if (!is_numeric($id) || $id <= 0) {
            return response()->json(['message' => 'Invalid sale ID'], 400);
        }
        // Find the sale by ID
        $sale = Sale::find($id);
        if (!$sale) {
            return response()->json(['message' => 'Sale not found'], 404);
        }
        // Validate the request data
        $validatedData = $request->validated();
        // Update the sale with the validated data
        $sale->update($validatedData);
        // Return the updated sale with a no content status
        return response()->json(['message' => 'Sale Updated successfully', 'sale' => $sale]);
        
    }

    //deletes a sale
    public function destroy($id)
    {
        // Validate the ID
        if (!is_numeric($id) || $id <= 0) {
            return response()->json(['message' => 'Invalid sale ID'], 400); 
        }
        // Find the sale by ID
        $sale = Sale::find($id);
        if (!$sale) {
            return response()->json(['message' => 'Sale not found'], 404);
        }
        // Delete the sale
        $sale->delete();
        // Return a success message with a 204 No Content status
        return response()->json(['message' => 'Sale deleted successfully']);
    }
    
}
