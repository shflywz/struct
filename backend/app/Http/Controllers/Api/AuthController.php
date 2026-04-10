<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\LogAttemptLogin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\RateLimiter;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'email' => 'required|string|email|max:191|unique:users_app,email',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'email' => $request->email,
            'password_hash' => Hash::make($request->password),
            // created_time dan updated_time otomatis diisi oleh database dengan default CURRENT_TIMESTAMP
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
        ], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
            'device_id' => 'required|string|max:64', // tambahan
        ]);

        // Rate limiting berdasarkan IP (5 percobaan per menit)
        $key = 'login-attempts:' . $request->ip();
        if (RateLimiter::tooManyAttempts($key, 5)) {
            $this->logAttempt(null, $request->email, $request->ip(), $request->userAgent(), false, 'Too many attempts');
            return response()->json(['message' => 'Too many login attempts. Please try again later.'], 429);
        }

        $user = User::where('email', $request->email)->first();

        // Cek kredensial
        if (!$user || !Hash::check($request->password, $user->password_hash)) {
            RateLimiter::hit($key, 60); // hit untuk rate limit
            $this->logAttempt($user ? $user->uaid : null, $request->email, $request->ip(), $request->userAgent(), false, 'Invalid credentials');
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        // Login berhasil
        RateLimiter::clear($key);

        // Update informasi login terakhir
        $user->last_login_at = now();
        $user->last_login_ip = $request->ip();
        $user->updated_time = now();
        $user->save();

        // Catat log sukses
        $this->updateDevice($user->uaid,$request->device_id,$request->userAgent(),$request->ip());
        $this->logAttempt($user->uaid, $request->email, $request->ip(), $request->userAgent(), true, null);

        // Generate token
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logged out successfully']);
    }

    public function user(Request $request)
    {
        return response()->json($request->user());
    }

    /**
     * Mencatat percobaan login ke tabel log_attempt_login
     */
    protected function logAttempt($uaid, $identity, $ip, $userAgent, $isSuccess, $failReason = null)
    {
        LogAttemptLogin::create([
            'uaid' => $uaid,
            'identity' => $identity,
            'ip_address' => $ip,
            'user_agent' => $userAgent,
            'is_success' => $isSuccess,
            'fail_reason' => $failReason,
            'attempt_time' => now(),
        ]);
    }

    protected function updateDevice($uaid, $deviceId, $userAgent, $ipAddress)
    {
        $device = \App\Models\UserDevice::where('uaid', $uaid)
            ->where('device_id', $deviceId)
            ->first();

        if ($device) {
            $device->last_used_at = now();
            $device->user_agent = $userAgent;
            $device->ip_address = $ipAddress;
            $device->save();
        } else {
            \App\Models\UserDevice::create([
                'uaid' => $uaid,
                'device_id' => $deviceId,
                'user_agent' => $userAgent,
                'ip_address' => $ipAddress,
                'last_used_at' => now(),
            ]);
        }
    }
}//END OF CLASS