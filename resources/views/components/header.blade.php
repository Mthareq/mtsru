{{-- resources/views/components/header.blade.php --}}
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', $title ?? 'MTS Riyadlul Ulum — Bendungan')</title>

    <link rel="icon" type="image/png" href="{{ asset('images/logo-mtsru.png') }}">

    {{-- Font: Nunito Sans (sesuai DESIGN.md) --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:ital,opsz,wght@0,6..12,400;0,6..12,500;0,6..12,600;0,6..12,700;0,6..12,800;0,6..12,900;1,6..12,400&display=swap" rel="stylesheet">

    {{-- Tailwind CSS + Color Palette Tokens (DESIGN.md) --}}
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#344F1F',
                        'primary-hover': '#263B16',
                        'primary-dark': '#253915',
                        'primary-deep': '#1F3112',
                        'primary-sidebar': '#1A290F',
                        'primary-soft': '#4A6633',
                        accent: '#F4991A',
                        'accent-hover': '#DC840C',
                        'accent-text': '#B56D05',
                        'surface-alt': '#F2EAD3',
                        background: '#F9F5F0',
                        'text-main': '#1E2916',
                        'text-secondary': '#4F5D45',
                        'switch-off': '#D8D2C4',
                        'preview-chrome': '#2B3F1B',
                    },
                    fontFamily: {
                        sans: ['"Nunito Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
                    },
                },
            },
        };
    </script>

    @stack('styles')
</head>
