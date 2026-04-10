<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $table = 'users_app';
    protected $primaryKey = 'uaid';
    public $incrementing = true;
    protected $keyType = 'int';

    // Matikan timestamps otomatis (created_at, updated_at) karena kita pakai created_time, updated_time sendiri
    public $timestamps = false;

    protected $fillable = [
        'email',
        'password_hash',
        'email_verified_at',
        'last_login_at',
        'last_login_ip',
        'created_by',
        'updated_by',
    ];

    protected $hidden = [
        'password_hash',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'last_login_at' => 'datetime',
        'created_time' => 'datetime',
        'updated_time' => 'datetime',
        'deleted_time' => 'datetime',
    ];

    // Laravel menggunakan method ini untuk mendapatkan password
    public function getAuthPassword()
    {
        return $this->password_hash;
    }

    // Relasi ke log percobaan login
    public function loginAttempts()
    {
        return $this->hasMany(LogAttemptLogin::class, 'uaid', 'uaid');
    }

    // Jika ingin tetap menambahkan kolom updated_time secara manual, kita bisa override method setUpdatedAt
    // Tapi lebih mudah menonaktifkan timestamps dan mengatur updated_time secara manual saat update.
}