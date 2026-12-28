import { useEffect, useState } from 'react';
import { Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../../Layouts/AdminLayout';

export default function DataEskul({
    ekskuls: initialEkskuls = { data: [], from: 0, to: 0, total: 0, current_page: 1, last_page: 1, pages: [] },
    kategoris = [],
    search = '',
    kategoriFilter = '',
    totalUnit = 0,
    totalSiswa = 0,
    totalAktif = 0,
    totalKategori = 0,
}) {
    const [rows, setRows] = useState(initialEkskuls.data || []);
    const [searchQuery, setSearchQuery] = useState(search);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [fileName, setFileName] = useState('Belum ada file dipilih');
    const [advisorPhotoFileName, setAdvisorPhotoFileName] = useState('Belum ada file dipilih');
    const [benefitsText, setBenefitsText] = useState('');

    useEffect(() => {
        setRows(initialEkskuls.data || []);
    }, [initialEkskuls]);

    const { data, setData, post, processing, errors, reset } = useForm({
        _method: 'POST',
        name: '',
        tagline: '',
        category_id: kategoris[0]?.id || '',
        advisor_name: '',
        advisor_photo_url: '',
        advisor_photo_file: null,
        about_text: '',
        benefits: [],
        whatsapp_url: '',
        schedule_time: '',
        venue: '',
        member_count: 0,
        thumbnail_url: '',
        thumbnail_file: null,
        is_active: true,
    });

    const openAddModal = () => {
        setEditingId(null);
        setFileName('Belum ada file dipilih');
        setAdvisorPhotoFileName('Belum ada file dipilih');
        setBenefitsText('');
        reset();
        setData({
            _method: 'POST',
            name: '',
            tagline: '',
            category_id: kategoris[0]?.id || '',
            advisor_name: '',
            advisor_photo_url: '',
            advisor_photo_file: null,
            about_text: '',
            benefits: [],
            whatsapp_url: '',
            schedule_time: '',
            venue: '',
            member_count: 0,
            thumbnail_url: '',
            thumbnail_file: null,
            is_active: true,
        });
        setModalOpen(true);
    };

    const openEditModal = (ekskul) => {
        setEditingId(ekskul.id);
        setFileName('Belum ada file dipilih');
        setAdvisorPhotoFileName('Belum ada file dipilih');
        setBenefitsText((ekskul.benefits || []).join('\n'));
        setData({
            _method: 'PUT',
            name: ekskul.name || '',
            tagline: ekskul.tagline || '',
            category_id: ekskul.category_id || kategoris[0]?.id || '',
            advisor_name: ekskul.advisor_name || '',
            advisor_photo_url: ekskul.advisor_photo_url || '',
            advisor_photo_file: null,
            about_text: ekskul.about_text || '',
            benefits: ekskul.benefits || [],
            whatsapp_url: ekskul.whatsapp_url || '',
            schedule_time: ekskul.schedule_time || '',
            venue: ekskul.venue || '',
            member_count: ekskul.member_count ?? 0,
            thumbnail_url: ekskul.thumbnail_url || '',
            thumbnail_file: null,
            is_active: Boolean(ekskul.is_active),
        });
        setModalOpen(true);
    };

    const handleModalSubmit = (e) => {
        e.preventDefault();
        const url = editingId
            ? `/admin/publikasi/ekstrakurikuler/data/${editingId}`
            : '/admin/publikasi/ekstrakurikuler/data';
        post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => setModalOpen(false),
        });
    };

    const handleFilter = (nextCat = kategoriFilter, nextSearch = searchQuery) => {
        const params = {};
        if (nextCat) params.kategori = nextCat;
        if (nextSearch) params.q = nextSearch;
        router.get('/admin/publikasi/ekstrakurikuler/data', params, {
            preserveState: true,
            replace: true,
        });
    };

    const handleToggle = async (ekskul) => {
        const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
        try {
            const res = await fetch(`/admin/publikasi/ekstrakurikuler/data/${ekskul.id}/status`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrf,
                    Accept: 'application/json',
                },
                body: '{}',
            });
            const result = await res.json();
            if (result.success) {
                setRows((prev) =>
                    prev.map((item) =>
                        item.id === ekskul.id ? { ...item, is_active: result.is_active } : item
                    )
                );
            }
        } catch {
            // ignore
        }
    };

    const handleDelete = (id) => {
        if (!window.confirm('Hapus unit ekstrakurikuler ini?')) return;
        router.delete(`/admin/publikasi/ekstrakurikuler/data/${id}`, { preserveScroll: true });
    };

    const firstError = Object.values(errors)[0];

    const topbarActions = (
        <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-accent hover:bg-accent-hover transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
        >
            <span className="font-bold text-[13px] text-text-main whitespace-nowrap">+ Tambah Ekskul Baru</span>
        </button>
    );

    return (
        <AdminLayout
            title="Manajemen Data Ekstrakurikuler"
            breadcrumb="Admin Panel / Publikasi & Kesiswaan / Ekstrakurikuler / Data Ekstrakurikuler"
            pageTitle="Manajemen Data Ekstrakurikuler"
            topbarActions={topbarActions}
        >
            {/* Ringkasan */}
            <section className="grid grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
                <div className="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-5 py-5">
                    <div>
                        <p className="text-[12px] font-semibold text-primary-soft">Total Unit Ekskul</p>
                        <p className="mt-1 font-bold text-[24px] leading-8 text-primary">{totalUnit}</p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-primary text-accent flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-5 h-5">
                            <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
                            <path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4" />
                        </svg>
                    </span>
                </div>
                <div className="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-5 py-5">
                    <div>
                        <p className="text-[12px] font-semibold text-primary-soft">Total Siswa Terdaftar</p>
                        <p className="mt-1 font-bold text-[24px] leading-8 text-primary">
                            {Number(totalSiswa).toLocaleString('id-ID')}+
                        </p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-surface-alt text-primary flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-5 h-5">
                            <circle cx="9" cy="8" r="3" />
                            <path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5.5a3 3 0 0 1 0 5.5M18 14a6 6 0 0 1 3 5v1" />
                        </svg>
                    </span>
                </div>
                <div className="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-5 py-5">
                    <div>
                        <p className="text-[12px] font-semibold text-primary-soft">Ekskul Wajib &amp; Pilihan</p>
                        <p className="mt-1 font-bold text-[20px] leading-8 text-[#B56D05]">{totalAktif} Aktif</p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-accent/15 text-[#B56D05] flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-5 h-5">
                            <circle cx="12" cy="12" r="9" />
                            <path d="m8 12 3 3 5-6" />
                        </svg>
                    </span>
                </div>
                <div className="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-5 py-5">
                    <div>
                        <p className="text-[12px] font-semibold text-primary-soft">Kategori Ekskul</p>
                        <p className="mt-1 font-bold text-[20px] leading-8 text-primary">{totalKategori} Kategori</p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-surface-alt text-primary flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-5 h-5">
                            <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
                        </svg>
                    </span>
                </div>
            </section>

            <section className="rounded-[24px] bg-white border border-surface-alt overflow-hidden">
                {/* Toolbar */}
                <div className="px-6 pt-6 pb-5">
                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onClick={() => handleFilter('', searchQuery)}
                            className={`rounded-full px-4 py-2 text-[12px] font-bold transition-colors ${
                                kategoriFilter === ''
                                    ? 'bg-primary text-background'
                                    : 'bg-background border border-surface-alt text-text-secondary hover:border-primary'
                            }`}
                        >
                            Semua ({totalUnit})
                        </button>
                        {kategoris.map((kat) => (
                            <button
                                key={kat.id}
                                type="button"
                                onClick={() => handleFilter(kat.slug, searchQuery)}
                                className={`rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${
                                    kategoriFilter === kat.slug
                                        ? 'bg-primary text-background'
                                        : 'bg-background border border-surface-alt text-text-secondary hover:border-primary'
                                }`}
                            >
                                {kat.name} ({kat.ekskul_count})
                            </button>
                        ))}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleFilter(kategoriFilter, searchQuery);
                        }}
                        className="mt-4 flex flex-wrap items-center gap-3"
                    >
                        <label className="flex items-center gap-2 h-10 w-full max-w-[360px] px-4 rounded-full bg-background border border-surface-alt focus-within:border-primary transition-colors">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 text-primary-soft shrink-0">
                                <circle cx="11" cy="11" r="7" />
                                <path d="m20 20-3.5-3.5" />
                            </svg>
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nama ekskul / pembina..."
                                className="w-full bg-transparent text-[13px] text-primary placeholder:text-primary-soft/60 focus:outline-none"
                            />
                        </label>
                        <button
                            type="submit"
                            className="h-10 px-5 rounded-full border border-surface-alt text-[12px] font-bold text-primary hover:border-primary transition-colors"
                        >
                            Cari
                        </button>
                    </form>
                </div>

                {/* Tabel */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="bg-surface-alt/50 text-[11px] font-bold tracking-[0.6px] text-text-secondary">
                                <th className="px-6 py-3.5">UNIT EKSTRAKURIKULER</th>
                                <th className="px-4 py-3.5">KATEGORI</th>
                                <th className="px-4 py-3.5">PEMBINA</th>
                                <th className="px-4 py-3.5">JADWAL &amp; TEMPAT</th>
                                <th className="px-4 py-3.5">ANGGOTA</th>
                                <th className="px-6 py-3.5">STATUS &amp; AKSI</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-surface-alt">
                            {rows.length > 0 ? (
                                rows.map((ekskul) => (
                                    <tr key={ekskul.id} className="hover:bg-background/70 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <span className="w-11 h-11 rounded-[10px] border border-surface-alt bg-background flex items-center justify-center overflow-hidden shrink-0 text-primary-soft">
                                                    {ekskul.thumbnail_preview ? (
                                                        <img src={ekskul.thumbnail_preview} alt="" className="w-full h-full object-cover" />
                                                    ) : (
                                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                                                            <rect x="3" y="5" width="18" height="14" rx="2" />
                                                            <circle cx="8.5" cy="10" r="1.5" />
                                                            <path d="m5 17 5-5 4 4 2-2 3 3" />
                                                        </svg>
                                                    )}
                                                </span>
                                                <span className="min-w-0">
                                                    <span className="block font-bold text-[13px] leading-5 text-primary">{ekskul.name}</span>
                                                    <span className="block text-[11px] leading-4 text-text-secondary">{ekskul.tagline}</span>
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="inline-flex rounded-full bg-surface-alt px-3 py-1.5 text-[11px] font-semibold text-primary whitespace-nowrap">
                                                {ekskul.category_name}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-2.5">
                                                {ekskul.advisor_photo_preview && (
                                                    <img
                                                        src={ekskul.advisor_photo_preview}
                                                        alt=""
                                                        className="w-8 h-8 rounded-full object-cover border border-surface-alt shrink-0"
                                                    />
                                                )}
                                                <span className="text-[12px] leading-5 text-primary">{ekskul.advisor_name}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="flex items-start gap-1.5 text-[12px] leading-5 text-primary">
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4 mt-0.5 text-[#B56D05] shrink-0">
                                                    <circle cx="12" cy="12" r="9" />
                                                    <path d="M12 7v5l3 2" />
                                                </svg>
                                                <span>
                                                    {ekskul.schedule_time}
                                                    <br />
                                                    <span className="text-text-secondary">{ekskul.venue}</span>
                                                </span>
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="inline-flex rounded-full bg-surface-alt px-3 py-1.5 text-[11px] font-semibold text-primary whitespace-nowrap">
                                                {Number(ekskul.member_count).toLocaleString('id-ID')} siswa
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggle(ekskul)}
                                                    className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
                                                        ekskul.is_active ? 'bg-primary' : 'bg-[#D8D2C4]'
                                                    }`}
                                                    aria-label="Ubah status ekskul"
                                                >
                                                    <span
                                                        className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-accent transition-transform ${
                                                            ekskul.is_active ? 'translate-x-5' : ''
                                                        }`}
                                                    />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => openEditModal(ekskul)}
                                                    className="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt transition-colors"
                                                    title="Edit ekskul"
                                                >
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4">
                                                        <path d="m4 20 4-1 11-11-3-3L5 16l-1 4Z" />
                                                        <path d="m14 6 3 3" />
                                                    </svg>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(ekskul.id)}
                                                    className="w-8 h-8 rounded-full flex items-center justify-center text-red-600 hover:bg-red-50 transition-colors"
                                                    title="Hapus ekskul"
                                                >
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4">
                                                        <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-10 text-center text-[13px] text-text-secondary">
                                        Belum ada unit ekstrakurikuler.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 border-t border-surface-alt">
                    <p className="text-[12px] text-text-secondary">
                        Menampilkan {initialEkskuls.from}–{initialEkskuls.to} dari {initialEkskuls.total} unit ekstrakurikuler
                    </p>
                    <nav className="flex items-center gap-1.5">
                        {initialEkskuls.prev_page_url ? (
                            <Link href={initialEkskuls.prev_page_url} className="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt">
                                &lsaquo;
                            </Link>
                        ) : (
                            <span className="w-8 h-8 rounded-full flex items-center justify-center text-primary-soft/40">&lsaquo;</span>
                        )}

                        {initialEkskuls.pages.map((p) => (
                            <Link
                                key={p.page}
                                href={p.url}
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold ${
                                    p.page === initialEkskuls.current_page
                                        ? 'bg-primary text-background'
                                        : 'text-primary hover:bg-surface-alt'
                                }`}
                            >
                                {p.page}
                            </Link>
                        ))}

                        {initialEkskuls.next_page_url ? (
                            <Link href={initialEkskuls.next_page_url} className="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt">
                                &rsaquo;
                            </Link>
                        ) : (
                            <span className="w-8 h-8 rounded-full flex items-center justify-center text-primary-soft/40">&rsaquo;</span>
                        )}
                    </nav>
                </div>
            </section>

            {/* Modal Tambah / Edit Ekskul */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
                    <div className="absolute inset-0 bg-text-main/50" onClick={() => setModalOpen(false)} />

                    <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-white border border-surface-alt shadow-xl">
                        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-6 py-5 bg-white border-b border-surface-alt">
                            <div>
                                <h2 className="font-bold text-[16px] text-primary">
                                    {editingId ? 'Edit Ekskul' : 'Tambah Ekskul Baru'}
                                </h2>
                                <p className="mt-1 text-[12px] text-text-secondary">
                                    Data unit ekstrakurikuler akan tampil pada direktori admin dan filter publik.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="w-9 h-9 rounded-full flex items-center justify-center text-primary-soft hover:bg-surface-alt transition-colors"
                                aria-label="Tutup"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                                    <path d="m6 6 12 12M18 6 6 18" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleModalSubmit} className="px-6 py-6">
                            {firstError && (
                                <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5 text-[12px] font-semibold text-red-700">
                                    {firstError}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="md:col-span-2">
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Nama Ekstrakurikuler</label>
                                    <input
                                        type="text"
                                        maxLength={150}
                                        required
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Contoh: Paskibra"
                                        className="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Tagline / Deskripsi Singkat</label>
                                    <input
                                        type="text"
                                        maxLength={180}
                                        value={data.tagline}
                                        onChange={(e) => setData('tagline', e.target.value)}
                                        placeholder="Contoh: Pasukan Pengibar Bendera"
                                        className="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Kategori</label>
                                    <select
                                        required
                                        value={data.category_id}
                                        onChange={(e) => setData('category_id', e.target.value)}
                                        className="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    >
                                        {kategoris.length > 0 ? (
                                            kategoris.map((kat) => (
                                                <option key={kat.id} value={kat.id}>
                                                    {kat.name}
                                                </option>
                                            ))
                                        ) : (
                                            <option value="" disabled>Silakan tambah kategori terlebih dahulu</option>
                                        )}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Pembina</label>
                                    <input
                                        type="text"
                                        maxLength={150}
                                        required
                                        value={data.advisor_name}
                                        onChange={(e) => setData('advisor_name', e.target.value)}
                                        placeholder="Nama pembina"
                                        className="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Jadwal</label>
                                    <input
                                        type="text"
                                        maxLength={120}
                                        required
                                        value={data.schedule_time}
                                        onChange={(e) => setData('schedule_time', e.target.value)}
                                        placeholder="Contoh: Jumat, 14.00 - 16.00 WIB"
                                        className="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Tempat</label>
                                    <input
                                        type="text"
                                        maxLength={120}
                                        required
                                        value={data.venue}
                                        onChange={(e) => setData('venue', e.target.value)}
                                        placeholder="Contoh: Lapangan Utama"
                                        className="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Jumlah Anggota</label>
                                    <input
                                        type="number"
                                        min={0}
                                        required
                                        value={data.member_count}
                                        onChange={(e) => setData('member_count', e.target.value)}
                                        className="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Foto / Thumbnail</label>
                                    <div className="w-full h-[46px] px-2 rounded-[24px] bg-background/60 border border-surface-alt flex items-center gap-3">
                                        <label
                                            htmlFor="ekskul-thumbnail-file"
                                            className="shrink-0 h-8 px-4 rounded-full bg-primary hover:bg-primary-hover transition-colors text-[12px] font-bold text-background flex items-center cursor-pointer"
                                        >
                                            Pilih File
                                        </label>
                                        <input
                                            id="ekskul-thumbnail-file"
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            onChange={(e) => {
                                                const f = e.target.files?.[0];
                                                setData('thumbnail_file', f || null);
                                                setFileName(f ? f.name : 'Belum ada file dipilih');
                                            }}
                                            className="sr-only"
                                        />
                                        <span className="min-w-0 truncate text-[12px] text-text-secondary">{fileName}</span>
                                    </div>
                                    <p className="mt-2 text-[11px] text-text-secondary">
                                        Unggah file JPG, PNG, atau WebP (maks. 3 MB) untuk mengganti foto / thumbnail.
                                    </p>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Foto Pembina</label>
                                    <div className="w-full h-[46px] px-2 rounded-[24px] bg-background/60 border border-surface-alt flex items-center gap-3">
                                        <label
                                            htmlFor="ekskul-advisor-photo-file"
                                            className="shrink-0 h-8 px-4 rounded-full bg-primary hover:bg-primary-hover transition-colors text-[12px] font-bold text-background flex items-center cursor-pointer"
                                        >
                                            Pilih File
                                        </label>
                                        <input
                                            id="ekskul-advisor-photo-file"
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            onChange={(e) => {
                                                const f = e.target.files?.[0];
                                                setData('advisor_photo_file', f || null);
                                                setAdvisorPhotoFileName(f ? f.name : 'Belum ada file dipilih');
                                            }}
                                            className="sr-only"
                                        />
                                        <span className="min-w-0 truncate text-[12px] text-text-secondary">{advisorPhotoFileName}</span>
                                    </div>
                                    <p className="mt-2 text-[11px] text-text-secondary">
                                        Foto pembina untuk ditampilkan pada halaman selengkapnya. Unggah file JPG, PNG, atau WebP (maks. 3 MB).
                                    </p>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Tentang Kegiatan</label>
                                    <textarea
                                        rows={4}
                                        maxLength={3000}
                                        value={data.about_text}
                                        onChange={(e) => setData('about_text', e.target.value)}
                                        placeholder="Tuliskan penjelasan singkat tentang kegiatan ini..."
                                        className="w-full px-4 py-3 rounded-[20px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none resize-y"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Manfaat Bergabung</label>
                                    <textarea
                                        rows={5}
                                        value={benefitsText}
                                        onChange={(e) => {
                                            const text = e.target.value;
                                            setBenefitsText(text);
                                            setData(
                                                'benefits',
                                                text
                                                    .split('\n')
                                                    .map((line) => line.trim())
                                                    .filter(Boolean)
                                            );
                                        }}
                                        placeholder={'Mengembangkan bakat dan minat\nMembangun kerjasama tim\nMenambah pengalaman organisasi'}
                                        className="w-full px-4 py-3 rounded-[20px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none resize-y"
                                    />
                                    <p className="mt-2 text-[11px] text-text-secondary">
                                        Tulis satu manfaat per baris (maksimal 12 poin).
                                    </p>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Link WhatsApp — Tombol Hubungi Kami</label>
                                    <input
                                        type="text"
                                        maxLength={500}
                                        value={data.whatsapp_url}
                                        onChange={(e) => setData('whatsapp_url', e.target.value)}
                                        placeholder="https://wa.me/6281399689600"
                                        className="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                    <p className="mt-2 text-[11px] text-text-secondary">
                                        Isi link WhatsApp (format <span className="font-semibold">https://wa.me/62...</span>) yang akan dibuka saat tombol &ldquo;Hubungi Kami&rdquo; diklik.
                                    </p>
                                </div>
                            </div>

                            <label className="mt-5 flex items-center gap-3 text-[12px] font-semibold text-text-secondary">
                                <input
                                    type="checkbox"
                                    checked={data.is_active}
                                    onChange={(e) => setData('is_active', e.target.checked)}
                                    className="w-4 h-4 accent-primary"
                                />
                                Aktifkan unit ekstrakurikuler ini
                            </label>

                            <div className="mt-6 flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setModalOpen(false)}
                                    className="h-10 px-5 rounded-full border border-surface-alt text-[13px] font-bold text-text-secondary hover:bg-background transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="h-10 px-6 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-60 transition-colors text-[13px] font-bold text-background"
                                >
                                    {processing ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Simpan Ekskul'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
