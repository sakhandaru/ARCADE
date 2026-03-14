<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class MockAuth
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (session()->has('mock_user_id')) {
            $userId = session()->get('mock_user_id');

            if (! Auth::check() || Auth::id() !== $userId) {
                Auth::loginUsingId($userId);
            }
        }

        return $next($request);
    }
}
