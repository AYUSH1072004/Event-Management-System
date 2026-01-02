<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Yaha tu define karega ki kaunse origins, headers, methods allowed hai.
    | Ye settings API ke liye CORS handle karte hai.
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],   // GET, POST, PUT, DELETE sab allow

    'allowed_origins' => ['http://localhost:1000', 'http://localhost:2000'],   // sab domains allow (production me specific domain daalna better hai)

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],   // sab headers allow

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => false,

];
