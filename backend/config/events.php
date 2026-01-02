<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Manual Override Expiry Months
    |--------------------------------------------------------------------------
    |
    | Yeh define karta hai ki manual status override end_date ke baad kitne
    | months tak valid rahega. Value .env file se aayegi, default 1 month.
    |
    */

    'manual_override_expiry_months' => env('EVENT_MANUAL_EXPIRY_MONTHS', 1),

];
