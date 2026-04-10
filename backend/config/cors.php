<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],  // path yang membutuhkan CORS
    'allowed_methods' => ['*'],  // izinkan semua method HTTP
    'allowed_origins' => [
        'http://localhost:5173',   // URL frontend React (Vite)
        'http://127.0.0.1:5173',
    ],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],   // izinkan semua header
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,   // penting jika menggunakan autentikasi (token/cookie)
];
