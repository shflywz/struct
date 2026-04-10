<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LogAttemptLogin extends Model
{
    protected $table = 'log_attempt_login';
    protected $primaryKey = 'lalid';
    public $timestamps = false; // karena kita pakai kolom attempt_time

    protected $fillable = [
        'uaid',
        'identity',
        'ip_address',
        'user_agent',
        'is_success',
        'fail_reason',
        'attempt_time',
    ];

    protected $casts = [
        'is_success' => 'boolean',
        'attempt_time' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'uaid', 'uaid');
    }
}