<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EventController;
use App\Http\Controllers\AnnouncementController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\RegisterController;
use App\Http\Controllers\PaymentController;


/*
|--------------------------------------------------------------------------
| Events CRUD
|--------------------------------------------------------------------------
*/

Route::apiResource('events', EventController::class);

/*
|--------------------------------------------------------------------------
| Announcements CRUD
|--------------------------------------------------------------------------
*/
Route::apiResource('announcements', AnnouncementController::class);

/*
|--------------------------------------------------------------------------
| Members CRUD
|--------------------------------------------------------------------------
*/
Route::apiResource('members', MemberController::class);

/*
|--------------------------------------------------------------------------
| Register API
|--------------------------------------------------------------------------
*/

Route::apiResource('registration', RegisterController::class)
    ->only(['index', 'show']);



Route::middleware('throttle:3,1')->post('/create-order', [PaymentController::class, 'createOrder']);
Route::middleware('throttle:5,1')->post('/submit-form', [PaymentController::class, 'submitForm']);
