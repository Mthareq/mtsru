import { useState } from 'react';
import { usePage } from '@inertiajs/react';
import PublikLayout from '../../../Layouts/PublikLayout';
import HeroSection from './components/HeroSection';
import ShowcaseBandsSection from './components/ShowcaseBandsSection';
import DindingPrestasiSection from './components/DindingPrestasiSection';

export default function Index({
    hero = {},
    heroPosters = [],
    bands = [],
    wall = {},
    options = {},
}) {
    const { props } = usePage();
    const schoolLogo = props.school?.logo || '/images/logo-mtsru.png';
    const [lightboxItem, setLightboxItem] = useState(null);

    const openPoster = (item) => {
        if (options.lightbox && item) {
            setLightboxItem(item);
        }
    };

    return (
        <PublikLayout title={`${hero.line1 || 'Prestasi Siswa'} — MTS Riyadlul Ulum`}>
            {/* 1. HERO BANNER PRESTASI */}
            <HeroSection hero={hero} heroPosters={heroPosters} total={wall.total ?? 0} />

            {/* 2. SHOWCASE BANDS */}
            <ShowcaseBandsSection
                bands={bands}
                options={options}
                schoolLogo={schoolLogo}
                onOpenPoster={openPoster}
            />

            {/* 3. DINDING PRESTASI */}
            <DindingPrestasiSection
                wall={wall}
                options={options}
                schoolLogo={schoolLogo}
                onOpenPoster={openPoster}
            />

            {/* Lightbox Modal */}
            {lightboxItem && (
                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[1px] flex items-center justify-center p-4">
                    <div className="bg-white border border-surface-alt rounded-[24px] w-full max-w-lg overflow-hidden shadow-xl">
                        {lightboxItem.photo_url && (
                            <div className="relative h-64 bg-primary-deep">
                                <img
                                    src={lightboxItem.photo_url}
                                    alt={lightboxItem.competition_name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}
                        <div className="p-6 space-y-3">
                            <div className="flex items-center justify-between gap-2">
                                <span className="px-3 py-1 rounded-full bg-accent text-primary-deep text-[11px] font-extrabold">
                                    {lightboxItem.award_title}
                                </span>
                                <span className="text-xs font-bold text-text-secondary">
                                    {lightboxItem.level} &middot; {lightboxItem.formatted_date}
                                </span>
                            </div>
                            <h3 className="font-extrabold text-lg text-primary leading-snug">
                                {lightboxItem.competition_name}
                            </h3>
                            <p className="text-xs text-text-secondary">
                                Penyelenggara: {lightboxItem.organizer}
                            </p>
                            <div className="rounded-xl bg-background border border-surface-alt p-3.5 text-xs">
                                <p className="font-bold text-primary">{lightboxItem.student_name}</p>
                                <p className="text-text-secondary">{lightboxItem.student_class}</p>
                            </div>
                            <div className="flex justify-end pt-2">
                                <button
                                    type="button"
                                    onClick={() => setLightboxItem(null)}
                                    className="h-9 px-5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold cursor-pointer"
                                >
                                    Tutup
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </PublikLayout>
    );
}
