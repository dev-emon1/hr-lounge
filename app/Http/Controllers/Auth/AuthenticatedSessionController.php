<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Models\admin\General;
use App\Models\admin\Slider;
use App\Providers\RouteServiceProvider;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    // public function create(): Response
    // {
    //     $sliders = Slider::select('id', 'title', 'image','description')->where('created_by', auth()->user()->id)
    //     // ->orWhere('created_by', null)
    //     ->get();
    //     $generals = General::select('id','title','slogan', 'logo')->where('created_by', auth()->user()->id)
    //     // ->orWhere('created_by', null)
    //     ->get();
    //     return Inertia::render('Auth/Login', [
    //         'canResetPassword' => Route::has('password.request'),
    //         'status' => session('status'),
    //         'user' => auth()->user(),
    //         'flash' => session()->get('flash'),
    //         'sliders' => $sliders,
    //         'generals' => $generals
    //     ]);
    // }
    public function create(): Response
    {
        $user = auth()->user();
        $userId = optional($user)->id;  // Safe access to id, even if $user is null

        $sliders = $user
            ? Slider::select('id', 'title', 'image', 'description')
                ->where('created_by', $userId)
                ->orWhereNull('created_by')
                ->get()
            : collect();  // empty collection if not logged in

        $generals = $user
            ? General::select('id', 'title', 'slogan', 'logo')
                ->where('created_by', $userId)
                ->orWhereNull('created_by')
                ->get()
            : collect();

        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
            'user' => $user,
            'flash' => session()->get('flash'),
            'sliders' => $sliders,
            'generals' => $generals,
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        // Validate reCAPTCHA token
        $request->validate([
            'recaptcha' => 'required',
        ]);
        // Verify reCAPTCHA with Google
        $response = Http::asForm()->post('https://www.google.com/recaptcha/api/siteverify', [
            'secret' => env('NOCAPTCHA_SECRET'),
            'response' => $request->recaptcha,
        ]);
        $responseData = $response->json();
        // dd($responseData);

        if (!$responseData['success']) {
            return redirect()->route('login')->withErrors([
                'recaptcha' => 'ReCAPTCHA validation failed. Please try again.',
            ]);
        }

        $request->authenticate();
        // Check if the authenticated user's status is 0
        if (Auth::user()->status == 0) {
            Auth::guard('web')->logout();
            return redirect()->route('login')->withErrors([
                'status' => 'Your account is inactive. Please contact support.',
            ]);
        }
        // if (auth()->user()->status == 0) {
        //     Auth::guard('web')->logout();
        //     $request->session()->invalidate();
        //     $request->session()->regenerateToken();

        //     return redirect('/')->with('success', 'Your account is inactive. Please contact support.');
        // }

        $request->session()->regenerate();

        return redirect()->intended(RouteServiceProvider::HOME)->with('success', 'Welcome to HR LOUNGE!');
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/');
    }
}
