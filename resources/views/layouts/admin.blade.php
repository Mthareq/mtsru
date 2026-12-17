{{-- resources/views/layouts/admin.blade.php --}}
<!DOCTYPE html>
<html lang="id">
@include('components.header', ['title' => 'Admin CMS — MTS Riyadlul Ulum'])
<body class="bg-[#F9F5F0] text-[#1E2916] font-sans antialiased min-h-screen">
    <div class="min-h-screen flex">
        {{-- Sidebar Admin --}}
        @include('components.admin.sidebar')

        {{-- Area Konten Utama --}}
        <div class="flex-1 min-w-0 flex flex-col">
            @includeIf('components.admin.topbar')

            <main class="flex-1 p-6 lg:p-8">
                @yield('content')
            </main>
        </div>
    </div>

    @stack('scripts')
</body>
</html>
