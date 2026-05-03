<?php

use App\Models\User;

$form_email = 'pmoore@example.net';


$user = User::where('email', $form_email)->first();

// $user->save();

// $user;

$form_email;
