{{-- resources/views/components/tailwind-config.blade.php --}}
{{-- Pengaturan Color Palette & Font untuk Blade & React (JSX) --}}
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
                    'primary-forest': '#1D2E11',
                    'primary-sidebar': '#1A290F',
                    'primary-sidebar-end': '#283D17',
                    'primary-soft': '#4A6633',
                    accent: '#F4991A',
                    'accent-hover': '#DC840C',
                    'accent-text': '#B56D05',
                    'accent-dark': '#995A00',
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
