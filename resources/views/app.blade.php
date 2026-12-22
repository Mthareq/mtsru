<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title inertia>{{ config('app.name', 'MTS Riyadlul Ulum') }}</title>

    <link rel="icon" type="image/png" href="{{ asset('images/logo-mtsru.png') }}">

    {{-- Font: Nunito Sans (sesuai DESIGN.md) --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:ital,opsz,wght@0,6..12,400;0,6..12,500;0,6..12,600;0,6..12,700;0,6..12,800;0,6..12,900;1,6..12,400&display=swap" rel="stylesheet">

    {{-- Tailwind CSS + Color Palette Tokens (DESIGN.md) --}}
    @include('components.tailwind-config')

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
</head>
<body class="bg-[#F9F5F0] text-[#1E2916] font-sans antialiased min-h-screen">
    @inertia
</body>
</html>
