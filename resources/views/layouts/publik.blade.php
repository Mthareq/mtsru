{{-- resources/views/layouts/publik.blade.php --}}
<!DOCTYPE html>
<html lang="id">
@include('components.header', ['title' => 'MTS Riyadlul Ulum — Bendungan'])
<body class="bg-[#F9F5F0] text-[#1E2916] font-sans antialiased min-h-screen flex flex-col">
    {{-- Header / Top Navigation Bar --}}
    @include('components.publik.navbar')

    {{-- Konten Utama --}}
    <main class="flex-1">
        @yield('content')
    </main>

    {{-- Footer --}}
    @includeIf('components.publik.footer')

    @stack('scripts')
</body>
</html>
