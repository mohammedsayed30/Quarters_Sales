<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SaleController;
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

//sales resource
Route::resource('sales-data', SaleController::class);

//default route

Route::fallback(function() {
    return response()->json(['message' => 'URL Not Found.'], 404);
})->name('api.fallback');