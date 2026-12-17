{{-- resources/views/layouts/auth.blade.php --}}
<!DOCTYPE html>
<html lang="id">
@include('components.header', ['title' => 'Admin Login — MTS Riyadlul Ulum'])
<body class="bg-[#F9F5F0] text-[#1E2916] font-sans antialiased min-h-screen">
    @yield('content')

    @stack('scripts')
</body>
</html>
