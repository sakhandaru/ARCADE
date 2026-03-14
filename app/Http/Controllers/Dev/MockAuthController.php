<?php

namespace App\Http\Controllers\Dev;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class MockAuthController extends Controller
{
    public function switch(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        session()->put('mock_user_id', $request->user_id);
        Auth::loginUsingId($request->user_id);

        return back()->with('success', 'Persona switched successfully.');
    }

    public function logout()
    {
        session()->forget('mock_user_id');
        Auth::logout();

        return redirect('/')->with('success', 'Logged out from Mock persona.');
    }
}
