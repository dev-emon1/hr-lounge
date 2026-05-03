<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <title inertia>{{ config('app.name', 'HR LOUNGE') }}</title>
    {{-- <title>Hr Lounge</title> --}}

    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <meta name="description" content="Simplify HR tasks with our cloud-based HR software. Manage payroll, employee records, recruitment, and performance tracking—all in one place. Perfect for growing businesses.">
    <meta name="keywords" content="HR software, HR Lounge, Human resources software, HR management tools, Payroll software, Employee management software, HR automation, Recruitment software, HR system, Talent management, Performance management software, Time tracking software, Benefits administration, Employee onboarding software, Workforce management, HR cloud software, HR analytics, HR platform, Employee self-service, HR compliance software, Attendance tracking software">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

    <!-- App favicon -->
    <link rel="shortcut icon" href="{{ asset('assets/images/logo.png') }}" type="image/x-icon">

    <!-- <link href="{{ asset('assets/css/preloader.css') }}" rel="stylesheet" type="text/css" id="app-style" /> -->
    <!-- App css -->
    <link href="{{ asset('assets/css/app.min.css') }}" rel="stylesheet" type="text/css" id="app-style" />
    <!-- Icons css -->
    <link href="{{ asset('assets/css/icons.min.css') }}" rel="stylesheet" type="text/css" />

    <!-- DataTables CSS -->
    <link rel="stylesheet" href="https://cdn.datatables.net/1.11.3/css/jquery.dataTables.min.css">
    <link href="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css" rel="stylesheet" />

    @routes
    @viteReactRefresh
    @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
    @inertiaHead
</head>

<body class="font-sans antialiased">
    @inertia


    <script src="https://kit.fontawesome.com/60cd01b8da.js" crossorigin="anonymous"></script>
    <!-- Theme Config Js -->
    <script src="{{ asset('assets/js/config.js') }}"></script>
    <!-- Vendor js -->
    <script src="{{ asset('assets/js/vendor.min.js') }}"></script>
    <script src="{{ asset('assets/vendor/lucide/umd/lucide.min.js') }}"></script>

    <!-- Apex Charts js -->
    {{-- <script src="{{asset('assets/vendor/apexcharts/apexcharts.min.js')}}"></script> --}}


    <!-- Dashboard App js -->
    {{-- <script src="{{asset('assets/js/pages/dashboard.js')}}"></script> --}}


    <!-- Bootstrap Wizard Form js -->
    {{-- <script src="{{ asset('assets/vendor/twitter-bootstrap-wizard/jquery.bootstrap.wizard.min.js') }}"></script> --}}

    <!-- Wizard Form Demo js -->
    {{-- <script src="{{ asset('assets/js/pages/form-wizard.init.js') }}"></script> --}}
    <!-- App js -->
    <script src="{{ asset('assets/js/app.js') }}"></script>
    <script src="{{ asset('assets/js/balkan.js') }}"></script>

    {{-- <script src="{{ asset('assets/js/multiple.js') }}"></script> --}}

    <!-- jQuery and DataTables JS -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://cdn.datatables.net/1.11.3/js/jquery.dataTables.min.js"></script>

    <script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script>
    <!-- <script src="https://balkan.app/js/OrgChart.js"></script> -->

    <script src="https://unpkg.com/gojs@3.0.11/release/go.js"></script>
    <script src="https://unpkg.com/create-gojs-kit@3.0.11/dist/extensions/DataInspector.js"></script>
    <script src="https://code.jquery.com/ui/1.13.2/jquery-ui.min.js"></script>
    <!-- jQuery UI CSS (optional for cursor and drag effects) -->
    <link rel="stylesheet" href="https://code.jquery.com/ui/1.13.2/themes/base/jquery-ui.css">

    <script>
        $(document).ready(function() {
            $(document).on("click", ".node", function() {
                $(".boc-edit-form").addClass("org-modal");
            });
        });
    </script>

</body>

</html>