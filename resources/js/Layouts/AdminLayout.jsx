import { useEffect, useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import Sidebar from '../Components/Admin/Sidebar';
import Topbar from '../Components/Admin/Topbar';

export default function AdminLayout({
    title = 'Admin CMS',
    breadcrumb = 'Admin Panel / Dashboard',
    pageTitle = 'Ringkasan Sistem',
    topbarActions = null,
    initialSearch = '',
    children,
}) {
    const { props } = usePage();
    const flash = props.flash || {};
    const [visibleFlash, setVisibleFlash] = useState({
        success: flash.success || null,
        error: flash.error || null,
    });

    useEffect(() => {
        setVisibleFlash({
            success: flash.success || null,
            error: flash.error || null,
        });

        if (!flash.success && !flash.error) return undefined;

        const timer = setTimeout(() => {
            setVisibleFlash({ success: null, error: null });
        }, 6000);

        return () => clearTimeout(timer);
    }, [flash.success, flash.error]);

    return (
        <>
            <Head title={title} />
            <div className="bg-background text-text-main font-sans antialiased min-h-screen flex">
                <Sidebar />

                <div className="flex-1 min-w-0 flex flex-col">
                    <Topbar
                        breadcrumb={breadcrumb}
                        pageTitle={pageTitle}
                        actions={topbarActions}
                        initialSearch={initialSearch}
                    />

                    <main className="flex-1 p-6 lg:p-8">
                        {visibleFlash.success && (
                            <div className="mb-6 rounded-2xl bg-primary/10 border border-primary/25 px-4 py-3 text-[13px] font-bold text-primary flex items-center justify-between gap-3">
                                <span>{visibleFlash.success}</span>
                                <button
                                    type="button"
                                    onClick={() => setVisibleFlash((prev) => ({ ...prev, success: null }))}
                                    className="text-primary/70 hover:text-primary font-bold text-base leading-none cursor-pointer"
                                    aria-label="Tutup notifikasi"
                                >
                                    &times;
                                </button>
                            </div>
                        )}
                        {visibleFlash.error && (
                            <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700 flex items-center justify-between gap-3">
                                <span>{visibleFlash.error}</span>
                                <button
                                    type="button"
                                    onClick={() => setVisibleFlash((prev) => ({ ...prev, error: null }))}
                                    className="text-red-500 hover:text-red-700 font-bold text-base leading-none cursor-pointer"
                                    aria-label="Tutup notifikasi"
                                >
                                    &times;
                                </button>
                            </div>
                        )}
                        {children}
                    </main>
                </div>
            </div>
        </>
    );
}
