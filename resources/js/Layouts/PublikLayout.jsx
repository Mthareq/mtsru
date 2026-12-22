import { useEffect } from 'react';
import { Head, usePage } from '@inertiajs/react';
import Navbar from '../Components/Publik/Navbar';
import Footer from '../Components/Publik/Footer';

export default function PublikLayout({ title = 'MTS Riyadlul Ulum', children }) {
    const { url } = usePage();
    const pageKey = url.split('#')[0];

    useEffect(() => {
        document.documentElement.classList.add('publik-scale-110');
        return () => {
            document.documentElement.classList.remove('publik-scale-110');
        };
    }, []);

    return (
        <>
            <Head title={title} />
            <div className="min-h-screen flex flex-col bg-background text-text-main font-sans antialiased">
                <Navbar />
                <main key={pageKey} className="flex-1 pt-16 animate-page-enter">
                    {children}
                </main>
                <Footer />
            </div>
        </>
    );
}
