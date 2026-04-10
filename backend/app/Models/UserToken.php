<?php

namespace App\Models;

use Laravel\Sanctum\PersonalAccessToken as SanctumPersonalAccessToken;

class UserToken extends SanctumPersonalAccessToken
{
    protected $table = 'users_token';
    protected $primaryKey = 'utid';
    public $incrementing = true;
    protected $keyType = 'int';
}