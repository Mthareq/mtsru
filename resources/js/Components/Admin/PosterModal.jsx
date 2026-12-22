import { useEffect, useState } from 'react';
import { useForm } from '@inertiajs/react';

export default function PosterModal({
    open = false,
    onClose,
    poster = null,
    bidangPilihan = [],
    tingkatPilihan = [],
}) {
    const isEdit = Boolean(poster?.id);
    const [fileName, setFileName] = useState('Belum ada file dipilih');

    const { data, setData, post, processing, errors, reset } = useForm({
        _method: 'POST',
        student_name: '',
        student_class: '',
        competition_name: '',
        organizer: '',
        field_category: bidangPilihan[0] || '',
        level: tingkatPilihan[0] || '',
        award_title: '',
        achievement_date: '',
        featured_order: 0,
        photo_url: '',
        photo_file: null,
        is_featured: false,
        is_visible: true,
    });

    useEffect(() => {
        if (!open) return;
        setFileName('Belum ada file dipilih');
        if (poster) {
            setData({
                _method: 'PUT',
                student_name: poster.student_name || '',
                student_class: poster.student_class || '',
                competition_name: poster.competition_name || '',
                organizer: poster.organizer || '',
                field_category: poster.field_category || bidangPilihan[0] || '',
                level: poster.level || tingkatPilihan[0] || '',
                award_title: poster.award_title || '',
                achievement_date: poster.achievement_date || '',
                featured_order: poster.featured_order ?? 0,
                photo_url: poster.photo_url || '',
                photo_file: null,
                is_featured: Boolean(poster.is_featured),
                is_visible: Boolean(poster.is_visible),
            });
        } else {
            reset();
            setData({
                _method: 'POST',
                student_name: '',
                student_class: '',
                competition_name: '',
                organizer: '',
                field_category: bidangPilihan[0] || '',
                level: tingkatPilihan[0] || '',
                award_title: '',
                achievement_date: '',
                featured_order: 0,
                photo_url: '',
                photo_file: null,
                is_featured: false,
                is_visible: true,
            });
        }
    }, [open, poster]);

    if (!open) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = isEdit
            ? `/admin/publikasi/prestasi/poster/${poster.id}`
            : '/admin/publikasi/prestasi/poster';

        post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => onClose?.(),
        });
    };

    const firstError = Object.values(errors)[0];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="judul-form-poster"
        >
            <div className="absolute inset-0 bg-text-main/50" onClick={onClose} />

            <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-white border border-surface-alt shadow-xl">
                <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-6 py-5 bg-white border-b border-surface-alt">
                    <div>
                        <h2 id="judul-form-poster" className="font-bold text-[16px] text-primary">
                            {isEdit ? 'Edit Poster Prestasi' : 'Tambah Poster Prestasi'}
                        </h2>
                        <p className="mt-1 text-[12px] text-text-secondary">
                            Poster akan muncul pada dinding prestasi halaman publik.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-9 h-9 rounded-full flex items-center justify-center text-primary-soft hover:bg-surface-alt transition-colors"
                        aria-label="Tutup"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                            <path d="m6 6 12 12M18 6 6 18" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="px-6 py-6">
                    {firstError && (
                        <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5 text-[12px] font-semibold text-red-700">
                            {firstError}
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-[12px] font-bold text-primary-soft mb-2">Nama Siswa / Tim</label>
                            <input
                                type="text"
                                maxLength={180}
                                required
                                value={data.student_name}
                                onChange={(e) => setData('student_name', e.target.value)}
                                className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[12px] font-bold text-primary-soft mb-2">Kelas</label>
                            <input
                                type="text"
                                maxLength={60}
                                required
                                value={data.student_class}
                                onChange={(e) => setData('student_class', e.target.value)}
                                className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-[12px] font-bold text-primary-soft mb-2">Nama Kompetisi</label>
                            <input
                                type="text"
                                maxLength={255}
                                required
                                value={data.competition_name}
                                onChange={(e) => setData('competition_name', e.target.value)}
                                className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[12px] font-bold text-primary-soft mb-2">Penyelenggara</label>
                            <input
                                type="text"
                                maxLength={200}
                                required
                                value={data.organizer}
                                onChange={(e) => setData('organizer', e.target.value)}
                                className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[12px] font-bold text-primary-soft mb-2">Bidang</label>
                            <select
                                required
                                value={data.field_category}
                                onChange={(e) => setData('field_category', e.target.value)}
                                className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none"
                            >
                                {bidangPilihan.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-[12px] font-bold text-primary-soft mb-2">Tingkat</label>
                            <select
                                required
                                value={data.level}
                                onChange={(e) => setData('level', e.target.value)}
                                className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none"
                            >
                                {tingkatPilihan.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-[12px] font-bold text-primary-soft mb-2">Penghargaan</label>
                            <input
                                type="text"
                                maxLength={120}
                                required
                                value={data.award_title}
                                onChange={(e) => setData('award_title', e.target.value)}
                                className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[12px] font-bold text-primary-soft mb-2">Tanggal Diraih</label>
                            <input
                                type="date"
                                required
                                value={data.achievement_date}
                                onChange={(e) => setData('achievement_date', e.target.value)}
                                className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[12px] font-bold text-primary-soft mb-2">Urutan Sorotan</label>
                            <input
                                type="number"
                                min={0}
                                value={data.featured_order}
                                onChange={(e) => setData('featured_order', e.target.value)}
                                className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-[12px] font-bold text-primary-soft mb-2">Foto Poster</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <input
                                    type="text"
                                    maxLength={500}
                                    placeholder="Path gambar"
                                    value={data.photo_url}
                                    onChange={(e) => setData('photo_url', e.target.value)}
                                    className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none"
                                />
                                <div className="w-full h-[44px] px-2 rounded-[22px] bg-background/60 border border-surface-alt flex items-center gap-3">
                                    <label
                                        htmlFor="poster-modal-file"
                                        className="shrink-0 h-8 px-4 rounded-full bg-primary text-[12px] font-bold text-background flex items-center cursor-pointer"
                                    >
                                        Pilih File
                                    </label>
                                    <input
                                        id="poster-modal-file"
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={(e) => {
                                            const f = e.target.files?.[0];
                                            setData('photo_file', f || null);
                                            setFileName(f ? f.name : 'Belum ada file dipilih');
                                        }}
                                        className="sr-only"
                                    />
                                    <span className="text-[12px] text-text-secondary truncate">{fileName}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-6">
                        <label className="flex items-center gap-2 text-[12px] font-semibold text-text-secondary">
                            <input
                                type="checkbox"
                                checked={data.is_featured}
                                onChange={(e) => setData('is_featured', e.target.checked)}
                                className="w-4 h-4 accent-primary"
                            />
                            Masuk sorotan utama
                        </label>
                        <label className="flex items-center gap-2 text-[12px] font-semibold text-text-secondary">
                            <input
                                type="checkbox"
                                checked={data.is_visible}
                                onChange={(e) => setData('is_visible', e.target.checked)}
                                className="w-4 h-4 accent-primary"
                            />
                            Tampil di dinding publik
                        </label>
                    </div>

                    <div className="mt-6 flex items-center justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="h-10 px-5 rounded-full border border-surface-alt text-[13px] font-bold text-text-secondary hover:bg-background transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="h-10 px-6 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-60 transition-colors text-[13px] font-bold text-background"
                        >
                            {processing ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Simpan Poster'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
