import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

function InfoRow({ icon, label, value, color = '#B56D05', avatar = '' }) {
    return (
        <div className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0" style={{ color }}>
                {icon}
            </span>
            <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-primary">{label}</p>
                <div className="mt-1 flex items-center gap-2.5">
                    {avatar && (
                        <img
                            src={avatar}
                            alt={`Foto ${label.toLowerCase()}`}
                            className="w-9 h-9 rounded-full object-cover border border-surface-alt shrink-0"
                        />
                    )}
                    <p className="text-[13px] text-text-secondary leading-snug break-words">{value || '-'}</p>
                </div>
            </div>
        </div>
    );
}

export default function DetailEkskul({ ekskul, whatsappFallback = '', onClose }) {
    const onCloseRef = useRef(onClose);
    onCloseRef.current = onClose;

    useEffect(() => {
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onCloseRef.current?.();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, []);

    if (!ekskul) return null;

    const benefits = Array.isArray(ekskul.benefits) ? ekskul.benefits.filter(Boolean) : [];
    const aboutText = ekskul.about_text || ekskul.tagline || '';
    const rawWa = ekskul.whatsapp_url || whatsappFallback || '';
    const waHref = rawWa
        ? rawWa.startsWith('http')
            ? rawWa
            : `https://wa.me/${String(rawWa).replace(/\D/g, '')}`
        : '';

    const fallbackPhoto = '/images/admin/hero/lobby-default.png';

    return createPortal(
        <div
            className="fixed inset-0 z-[60] overflow-y-auto bg-background"
            role="dialog"
            aria-modal="true"
            aria-label={`Detail ekstrakurikuler ${ekskul.name}`}
        >
            {/* HERO DETAIL */}
            <section
                className="relative overflow-hidden min-h-[520px] flex items-center"
                style={{ background: 'linear-gradient(115deg, #1D2E11 0%, #344F1F 55%, #4A6633 100%)' }}
            >
                <div
                    className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full opacity-15 pointer-events-none"
                    style={{ background: 'radial-gradient(circle, #F4991A 0%, transparent 70%)' }}
                />

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Kiri */}
                    <div className="lg:col-span-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="inline-flex items-center gap-2 text-[13px] font-semibold text-surface-alt hover:text-white transition-colors cursor-pointer mb-12"
                        >
                            <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M19 12H5M12 19l-7-7 7-7" />
                            </svg>
                            <span>Kembali ke Ekstrakurikuler</span>
                        </button>

                        <h1 className="font-extrabold text-5xl sm:text-6xl lg:text-[64px] leading-[1.05] tracking-tight text-background break-words">
                            {ekskul.name}
                        </h1>

                        {ekskul.advisor_name && (
                            <p className="mt-5 text-lg sm:text-xl text-surface-alt font-medium">
                                Guru Pembina : {ekskul.advisor_name}
                            </p>
                        )}

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-2.5 text-[13px] font-semibold text-background">
                                <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                                <span>{ekskul.member_count ?? 0} siswa</span>
                            </span>
                            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-2.5 text-[13px] font-semibold text-background">
                                <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M12 7v5l3 2" />
                                </svg>
                                <span>Terjadwal</span>
                            </span>
                        </div>
                    </div>

                    {/* Kanan: Foto Kegiatan */}
                    <div className="lg:col-span-6">
                        <div className="rounded-[24px] overflow-hidden bg-primary-deep/50 shadow-[0_24px_56px_-16px_rgba(31,49,18,0.45)] aspect-[4/3] border border-white/15">
                            <img
                                src={ekskul.thumbnail_url || fallbackPhoto}
                                alt={ekskul.name}
                                onError={(e) => {
                                    if (e.currentTarget.src !== window.location.origin + fallbackPhoto) {
                                        e.currentTarget.src = fallbackPhoto;
                                    }
                                }}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* BODY DETAIL */}
            <section className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Kolom Kiri */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    {aboutText && (
                        <div className="rounded-[20px] bg-white border border-surface-alt p-7 sm:p-8 shadow-[0_1px_2px_rgba(31,49,18,0.04)]">
                            <h2 className="font-extrabold text-2xl text-primary">Tentang Kegiatan</h2>
                            <p className="mt-4 text-[14px] text-text-secondary leading-relaxed whitespace-pre-line">
                                {aboutText}
                            </p>
                        </div>
                    )}

                    {benefits.length > 0 && (
                        <div className="rounded-[20px] bg-white border border-surface-alt p-7 sm:p-8 shadow-[0_1px_2px_rgba(31,49,18,0.04)]">
                            <h2 className="font-extrabold text-2xl text-primary">Manfaat Bergabung</h2>
                            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                                {benefits.map((benefit, idx) => (
                                    <li key={idx} className="flex items-start gap-2.5 text-[13px] text-text-secondary leading-snug">
                                        <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {/* Kolom Kanan */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="rounded-[20px] bg-white border border-surface-alt p-6 sm:p-7 shadow-[0_1px_2px_rgba(31,49,18,0.04)] space-y-5">
                        <h2 className="font-extrabold text-lg text-primary">Informasi Kegiatan</h2>

                        <InfoRow
                            label="Pembina"
                            value={ekskul.advisor_name}
                            color="#B56D05"
                            avatar={ekskul.advisor_photo_url}
                            icon={
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M8 21h8M12 17v4M9 8.5a3 3 0 0 1 6 0c0 2-3 2.5-3 4.5" />
                                </svg>
                            }
                        />

                        <InfoRow
                            label="Tempat"
                            value={ekskul.venue}
                            color="#4A6633"
                            icon={
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 10c0 7-8 12-8 12S4 17 4 10a8 8 0 1 1 16 0Z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                            }
                        />

                        <InfoRow
                            label="Jadwal"
                            value={ekskul.schedule_time}
                            color="#B56D05"
                            icon={
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M12 7v5l3 2" />
                                </svg>
                            }
                        />

                        <InfoRow
                            label="Peserta"
                            value={`${ekskul.member_count ?? 0} siswa`}
                            color="#F4991A"
                            icon={
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            }
                        />
                    </div>

                    <div
                        className="rounded-[20px] p-7 shadow-[0_12px_28px_-12px_rgba(31,49,18,0.45)]"
                        style={{ background: 'linear-gradient(135deg, #263B16 0%, #344F1F 55%, #4A6633 100%)' }}
                    >
                        <h3 className="font-extrabold text-xl text-background">Tertarik Bergabung?</h3>
                        <p className="mt-2.5 text-[13px] text-surface-alt/85 leading-relaxed">
                            Hubungi kami untuk informasi lebih lanjut tentang pendaftaran dan persyaratan.
                        </p>
                        {waHref ? (
                            <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-background text-primary-deep font-bold text-[13px] py-3.5 px-5 hover:bg-white transition-colors"
                            >
                                Hubungi Kami
                                <svg className="w-4 h-4 text-accent-text" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M7 17 17 7M8 7h9v9" />
                                </svg>
                            </a>
                        ) : (
                            <button
                                type="button"
                                disabled
                                className="mt-5 w-full rounded-xl bg-background/60 text-primary-deep/60 font-bold text-[13px] py-3.5 px-5 cursor-not-allowed"
                            >
                                Hubungi Kami
                            </button>
                        )}
                    </div>
                </div>
            </section>
        </div>,
        document.body
    );
}
