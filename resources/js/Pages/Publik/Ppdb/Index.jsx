import { useState } from 'react';
import PublikLayout from '../../../Layouts/PublikLayout';

export default function Index({
    isPublished = true,
    eyebrow = 'Penerimaan Siswa Baru',
    title = 'Panduan PSB',
    subtitle = '',
    ctaLabel = 'Daftar di website PSB',
    ctaUrl = 'https://psb.mtsriyadlululum.sch.id',
    flipbookUrl = '',
    tracks = [],
    options = {},
    contact = {},
}) {
    const [activeTrackIndex, setActiveTrackIndex] = useState(0);
    const activeTrack = tracks[activeTrackIndex] || null;

    const formatWaLink = (number) => {
        const digits = String(number || '').replace(/\D/g, '');
        if (!digits) return '#';
        const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
        return `https://wa.me/${normalized}`;
    };

    const resolvedFlipbook = activeTrack?.flipbook_url || flipbookUrl;
    const resolvedPdf = activeTrack?.pdf_url;

    const tocItems = activeTrack
        ? [
              activeTrack.schedules?.length > 0 && { id: 'jadwal', label: 'Jadwal & Linimasa' },
              activeTrack.syarat?.length > 0 && { id: 'syarat', label: 'Syarat Pendaftaran' },
              activeTrack.alur?.length > 0 && { id: 'alur', label: 'Cara Mendaftar' },
              (activeTrack.materi?.length > 0 || activeTrack.ketentuanTes?.length > 0) && {
                  id: 'materi',
                  label: 'Materi & Ketentuan Tes',
              },
              activeTrack.fees?.length > 0 && { id: 'biaya', label: 'Biaya' },
              activeTrack.daftarUlang?.length > 0 && {
                  id: 'daftar-ulang',
                  label: 'Ketentuan Daftar Ulang',
              },
              { id: 'kontak', label: 'Hubungi Panitia PSB' },
          ].filter(Boolean)
        : [];

    return (
        <PublikLayout title={`${title} — MTS Riyadlul Ulum`}>
            <section className="bg-background py-10 lg:py-14">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {!isPublished ? (
                        <div className="rounded-[28px] bg-white border border-surface-alt p-12 text-center shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-wider text-accent-dark">
                                {eyebrow}
                            </p>
                            <h1 className="mt-2 font-extrabold text-2xl sm:text-3xl text-primary">
                                Informasi {title} Belum Dipublikasikan
                            </h1>
                            <p className="mt-2 text-sm text-text-secondary max-w-md mx-auto">
                                Pedoman penerimaan siswa baru sedang dipersiapkan oleh panitia. Silakan kunjungi kembali dalam waktu dekat.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Header Row */}
                            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
                                <div>
                                    <p className="text-xs font-bold text-accent-dark">{eyebrow}</p>
                                    <h1 className="mt-1 font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-primary tracking-tight leading-tight">
                                        {title}
                                    </h1>
                                </div>
                                {subtitle && (
                                    <p className="text-xs sm:text-sm text-text-secondary max-w-sm lg:text-right leading-relaxed">
                                        {subtitle}
                                    </p>
                                )}
                            </div>

                            {/* Track Switcher Cards */}
                            {tracks.length === 0 ? (
                                <div className="rounded-[28px] bg-white border border-surface-alt p-10 text-center shadow-sm">
                                    <p className="font-extrabold text-lg text-primary">
                                        Belum Ada Jalur Pendaftaran Aktif
                                    </p>
                                    <p className="mt-1.5 text-xs sm:text-sm text-text-secondary">
                                        Saat ini belum ada jalur penerimaan siswa baru yang dibuka. Silakan periksa kembali secara berkala.
                                    </p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                                    {tracks.map((track, idx) => {
                                        const isActive = idx === activeTrackIndex;
                                        return (
                                            <button
                                                key={track.id}
                                                type="button"
                                                onClick={() => setActiveTrackIndex(idx)}
                                                className={`text-left rounded-2xl p-4 sm:p-5 flex items-center gap-4 transition-all cursor-pointer ${
                                                    isActive
                                                        ? 'bg-white border-2 border-primary shadow-sm'
                                                        : 'bg-white/75 border border-surface-alt hover:border-primary/40'
                                                }`}
                                            >
                                                <div className="w-16 h-14 rounded-xl bg-background border border-surface-alt flex items-center justify-center shrink-0 overflow-hidden">
                                                    {track.cover_image_url ? (
                                                        <img
                                                            src={track.cover_image_url}
                                                            alt={track.tab_title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <svg
                                                            className="w-6 h-6 text-primary/70"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        >
                                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                            <polyline points="14 2 14 8 20 8" />
                                                            <line x1="16" x2="8" y1="13" y2="13" />
                                                            <line x1="16" x2="8" y1="17" y2="17" />
                                                        </svg>
                                                    )}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex items-center justify-between gap-2">
                                                        <p className="text-[11px] font-bold text-accent-dark truncate">
                                                            {track.sub_label}
                                                        </p>
                                                        {!track.is_open && (
                                                            <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-bold shrink-0">
                                                                Ditutup
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="mt-0.5 font-extrabold text-sm sm:text-base text-primary leading-snug">
                                                        {track.tab_title}
                                                    </p>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}

                            {/* 2-Column Content */}
                            {activeTrack && (
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                                    {/* Left Sticky Sidebar */}
                                    <aside className="lg:col-span-3 lg:sticky lg:top-24 flex flex-col gap-3">
                                        <div className="rounded-2xl bg-white border border-surface-alt p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                                            <p className="text-[11px] font-extrabold uppercase tracking-wider text-text-secondary mb-3">
                                                DAFTAR ISI
                                            </p>
                                            <nav className="flex flex-col gap-2">
                                                {tocItems.map((item) => (
                                                    <a
                                                        key={item.id}
                                                        href={`#${item.id}`}
                                                        className="text-xs font-semibold text-primary hover:text-accent-dark transition-colors py-1"
                                                    >
                                                        {item.label}
                                                    </a>
                                                ))}
                                            </nav>
                                        </div>

                                        {ctaLabel && (
                                            <a
                                                href={ctaUrl || '#'}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-between gap-2 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs pl-5 pr-2 py-2 shadow-sm transition-colors"
                                            >
                                                <span>{ctaLabel}</span>
                                                <span className="w-7 h-7 rounded-full bg-white text-primary flex items-center justify-center shrink-0">
                                                    <svg
                                                        className="w-3.5 h-3.5"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2.4"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        <path d="M7 17 17 7M7 7h10v10" />
                                                    </svg>
                                                </span>
                                            </a>
                                        )}

                                        {resolvedFlipbook && (
                                            <a
                                                href={resolvedFlipbook}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-surface-alt hover:border-primary text-primary font-bold text-xs px-5 py-2.5 transition-colors"
                                            >
                                                <svg
                                                    className="w-4 h-4 text-accent-dark"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                                                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                                                </svg>
                                                <span>Lihat versi flipbook</span>
                                            </a>
                                        )}

                                        {resolvedPdf && (
                                            <a
                                                href={resolvedPdf}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                download
                                                className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-surface-alt hover:border-primary text-primary font-bold text-xs px-5 py-2.5 transition-colors"
                                            >
                                                <svg
                                                    className="w-4 h-4 text-accent-dark"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                                    <polyline points="7 10 12 15 17 10" />
                                                    <line x1="12" x2="12" y1="15" y2="3" />
                                                </svg>
                                                <span>Unduh PDF</span>
                                            </a>
                                        )}
                                    </aside>

                                    {/* Right Content */}
                                    <div className="lg:col-span-9 space-y-6">
                                        {/* Active Track Heading */}
                                        <div>
                                            <p className="text-xs font-bold text-accent-dark">
                                                {activeTrack.sub_label}
                                            </p>
                                            <h2 className="mt-1 font-extrabold text-2xl sm:text-3xl text-primary tracking-tight">
                                                {activeTrack.tab_title}
                                            </h2>
                                            {activeTrack.summary && (
                                                <p className="mt-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
                                                    {activeTrack.summary}
                                                </p>
                                            )}
                                        </div>

                                        {/* Dark Summary Cards */}
                                        {activeTrack.cards?.length > 0 && (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                                {activeTrack.cards.map((card, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="card-sweep rounded-2xl bg-primary-deep p-6 text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/15"
                                                    >
                                                        <p className="text-[11px] font-bold text-accent uppercase tracking-wider">
                                                            {card.label}
                                                        </p>
                                                        <p className="mt-2 text-lg sm:text-xl font-extrabold leading-snug">
                                                            {card.value_text}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Jadwal & Linimasa */}
                                        {activeTrack.schedules?.length > 0 && (
                                            <section
                                                id="jadwal"
                                                className="scroll-mt-24 rounded-2xl bg-white border border-surface-alt p-6 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                                            >
                                                <h3 className="font-extrabold text-base sm:text-lg text-primary mb-5">
                                                    Jadwal &amp; Linimasa
                                                </h3>
                                                <div className="relative pl-5 space-y-4 before:content-[''] before:absolute before:left-[6px] before:top-2 before:bottom-2 before:w-[2px] before:bg-surface-alt">
                                                    {activeTrack.schedules.map((item, idx) => (
                                                        <div key={idx} className="relative">
                                                            <span
                                                                className={`absolute -left-5 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm ${
                                                                    options.highlightOngoing && idx === 0
                                                                        ? 'bg-accent'
                                                                        : 'bg-primary'
                                                                }`}
                                                            />
                                                            <div className="rounded-xl bg-background/70 border border-surface-alt px-4 py-3">
                                                                <p className="text-[11px] font-bold text-accent-dark">
                                                                    {item.date_label}
                                                                </p>
                                                                <p className="text-xs sm:text-sm font-bold text-primary mt-0.5">
                                                                    {item.event_title}
                                                                </p>
                                                                {options.showVenue && item.venue_detail && (
                                                                    <p className="text-[11px] text-text-secondary mt-1">
                                                                        {item.venue_detail}
                                                                    </p>
                                                                )}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </section>
                                        )}

                                        {/* Syarat Pendaftaran */}
                                        {activeTrack.syarat?.length > 0 && (
                                            <section
                                                id="syarat"
                                                className="scroll-mt-24 rounded-2xl bg-white border border-surface-alt p-6 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                                            >
                                                <h3 className="font-extrabold text-base sm:text-lg text-primary mb-4">
                                                    Syarat Pendaftaran
                                                </h3>
                                                <ul className="space-y-2.5 text-xs sm:text-[13px] text-text-main">
                                                    {activeTrack.syarat.map((item, idx) => (
                                                        <li key={idx} className="flex items-start gap-3">
                                                            <svg
                                                                className="w-4 h-4 text-accent-dark mt-0.5 shrink-0"
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="2.5"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                            >
                                                                <polyline points="20 6 9 17 4 12" />
                                                            </svg>
                                                            <span className="leading-relaxed">{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </section>
                                        )}

                                        {/* Cara Mendaftar */}
                                        {activeTrack.alur?.length > 0 && (
                                            <section
                                                id="alur"
                                                className="scroll-mt-24 rounded-2xl bg-white border border-surface-alt p-6 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                                            >
                                                <h3 className="font-extrabold text-base sm:text-lg text-primary mb-4">
                                                    Cara Mendaftar
                                                </h3>
                                                <ol className="space-y-3 text-xs sm:text-[13px] text-text-main">
                                                    {activeTrack.alur.map((step, idx) => (
                                                        <li key={idx} className="flex items-start gap-3">
                                                            <span className="w-6 h-6 rounded-full bg-primary text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                                                {idx + 1}
                                                            </span>
                                                            <span className="leading-relaxed pt-0.5">
                                                                {step}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ol>
                                                {options.showTutorial && options.tutorialNote && (
                                                    <p className="mt-4 pt-3 border-t border-surface-alt text-xs italic text-text-secondary">
                                                        {options.tutorialUrl ? (
                                                            <a
                                                                href={options.tutorialUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="hover:text-primary underline"
                                                            >
                                                                {options.tutorialNote}
                                                            </a>
                                                        ) : (
                                                            options.tutorialNote
                                                        )}
                                                    </p>
                                                )}
                                            </section>
                                        )}

                                        {/* Materi & Ketentuan Tes */}
                                        {(activeTrack.materi?.length > 0 ||
                                            activeTrack.ketentuanTes?.length > 0) && (
                                            <section
                                                id="materi"
                                                className="scroll-mt-24 rounded-2xl bg-white border border-surface-alt p-6 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                                            >
                                                <h3 className="font-extrabold text-base sm:text-lg text-primary mb-4">
                                                    Materi &amp; Ketentuan Tes
                                                </h3>
                                                {activeTrack.materi?.length > 0 && (
                                                    <div className="rounded-xl border border-surface-alt divide-y divide-surface-alt overflow-hidden mb-4">
                                                        {activeTrack.materi.map((m, idx) => (
                                                            <div
                                                                key={idx}
                                                                className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-4 py-3 text-xs sm:text-[13px] bg-background/40"
                                                            >
                                                                <span className="sm:col-span-4 font-bold text-primary">
                                                                    {m.subject_name}
                                                                </span>
                                                                <span className="sm:col-span-8 text-text-secondary">
                                                                    {m.coverage_description}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                                {activeTrack.ketentuanTes?.length > 0 && (
                                                    <ul className="space-y-1.5 text-xs text-text-secondary">
                                                        {activeTrack.ketentuanTes.map((ket, idx) => (
                                                            <li key={idx} className="flex items-start gap-2">
                                                                <span className="text-accent-dark font-bold">
                                                                    •
                                                                </span>
                                                                <span>{ket}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </section>
                                        )}

                                        {/* Biaya */}
                                        {activeTrack.fees?.length > 0 && (
                                            <section
                                                id="biaya"
                                                className="scroll-mt-24 rounded-2xl bg-white border border-surface-alt p-6 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                                            >
                                                <h3 className="font-extrabold text-base sm:text-lg text-primary mb-4">
                                                    Biaya
                                                </h3>
                                                <div className="rounded-xl border border-surface-alt divide-y divide-surface-alt overflow-hidden">
                                                    {activeTrack.fees.map((fee, idx) => (
                                                        <div
                                                            key={idx}
                                                            className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-4 py-3.5 text-xs sm:text-[13px] bg-background/40"
                                                        >
                                                            <span className="sm:col-span-5 font-bold text-primary">
                                                                {fee.fee_component}
                                                            </span>
                                                            <span className="sm:col-span-7 text-text-main font-semibold">
                                                                {fee.amount_text}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </section>
                                        )}

                                        {/* Ketentuan Daftar Ulang */}
                                        {activeTrack.daftarUlang?.length > 0 && (
                                            <section
                                                id="daftar-ulang"
                                                className="scroll-mt-24 rounded-2xl bg-white border border-surface-alt p-6 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                                            >
                                                <h3 className="font-extrabold text-base sm:text-lg text-primary mb-4">
                                                    Ketentuan Daftar Ulang
                                                </h3>
                                                <ul className="space-y-2 text-xs sm:text-[13px] text-text-main">
                                                    {activeTrack.daftarUlang.map((item, idx) => (
                                                        <li key={idx} className="flex items-start gap-2.5">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                                                            <span className="leading-relaxed">{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </section>
                                        )}

                                        {/* Hubungi Panitia PSB */}
                                        <section
                                            id="kontak"
                                            className="scroll-mt-24 rounded-2xl bg-white border border-surface-alt p-6 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                                        >
                                            <h3 className="font-extrabold text-base sm:text-lg text-primary mb-4">
                                                Hubungi Panitia PSB
                                            </h3>
                                            <div className="rounded-xl border border-surface-alt divide-y divide-surface-alt overflow-hidden">
                                                {contact.waNumber && (
                                                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-4 py-3.5 text-xs sm:text-[13px] bg-background/40">
                                                        <span className="sm:col-span-5 font-bold text-primary">
                                                            WhatsApp
                                                        </span>
                                                        <span className="sm:col-span-7 text-text-main">
                                                            {contact.waDirect ? (
                                                                <a
                                                                    href={formatWaLink(contact.waNumber)}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="font-semibold text-primary hover:text-accent-dark underline"
                                                                >
                                                                    {contact.waNumber}
                                                                </a>
                                                            ) : (
                                                                contact.waNumber
                                                            )}
                                                        </span>
                                                    </div>
                                                )}
                                                {contact.email && (
                                                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-4 py-3.5 text-xs sm:text-[13px] bg-background/40">
                                                        <span className="sm:col-span-5 font-bold text-primary">
                                                            Email
                                                        </span>
                                                        <a
                                                            href={`mailto:${contact.email}`}
                                                            className="sm:col-span-7 text-text-main hover:text-accent-dark"
                                                        >
                                                            {contact.email}
                                                        </a>
                                                    </div>
                                                )}
                                                {contact.website && (
                                                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-4 py-3.5 text-xs sm:text-[13px] bg-background/40">
                                                        <span className="sm:col-span-5 font-bold text-primary">
                                                            Website
                                                        </span>
                                                        <a
                                                            href={
                                                                /^https?:\/\//i.test(contact.website)
                                                                    ? contact.website
                                                                    : `https://${contact.website}`
                                                            }
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="sm:col-span-7 text-text-main hover:text-accent-dark"
                                                        >
                                                            {contact.website}
                                                        </a>
                                                    </div>
                                                )}
                                            </div>

                                            {contact.contactNote && (
                                                <p className="mt-3 text-xs text-text-secondary">
                                                    {contact.contactNote}
                                                </p>
                                            )}

                                            {contact.disclaimer && (
                                                <p className="mt-3 pt-3 border-t border-surface-alt text-[11px] italic text-text-secondary/80 leading-relaxed">
                                                    {contact.disclaimer}
                                                </p>
                                            )}
                                        </section>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </PublikLayout>
    );
}
