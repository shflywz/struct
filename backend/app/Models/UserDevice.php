<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserDevice extends Model
{
    protected $table = 'users_devices';
    protected $primaryKey = 'udid';
    public $timestamps = false; // karena kita punya kolom last_used_at

    protected $fillable = [
        'uaid',
        'device_id',
        'user_agent',
        'ip_address',
        'last_used_at',
    ];

    protected $casts = [
        'last_used_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'uaid', 'uaid');
    }
}