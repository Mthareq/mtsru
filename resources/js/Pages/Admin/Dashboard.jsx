import { Link } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

const STATUS_BADGES = {
    published: { label: 'Terbit', className: 'bg-surface-alt text-primary' },
    draft: { label: 'Draf', className: 'bg-accent/25 text-primary' },
    scheduled: { label: 'Terjadwal', className: 'bg-surface-alt/60 text-primary-soft' },
};

export default function Dashboard({
    search = '',
    totalBeritaTerbit = 0,
    beritaMingguIni = 0,
    totalEkstrakurikuler = 0,
    jumlahKategoriEkskul = 0,
    totalPrestasi = 0,
    jalurPpdbAktif = null,
    beritaTerbaru = [],
    aktivitasTerakhir = [],
}) {
    return (
        <AdminLayout
            title="Dashboard Admin"
            breadcrumb="Admin Panel / Dashboard"
            pageTitle="Ringkasan Sistem"
            initialSearch={search}
        >
            <div className="flex flex-col gap-7">
                {/* ROW 1: 4 KPI Cards */}
                <section aria-label="Ringkasan Statistik Utama" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    <article className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-3">
                            <span className="font-normal text-primary-soft text-[13px] leading-[18px]">
                                Total Berita Terbit
                            </span>
                            <div className="w-10 h-10 rounded-[24px] bg-primary flex items-center justify-center shrink-0">
                                <img src="/images/admin/dashboard/kpi-berita.svg" alt="" width={20} height={20} className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="pt-3">
                            <p className="font-bold text-primary text-[32px] leading-[38px] tracking-[-0.5px]">
                                {totalBeritaTerbit}
                            </p>
                        </div>
                        <div className="pt-3">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-alt/70 font-semibold text-primary text-xs leading-4">
                                +{beritaMingguIni} minggu ini
                            </span>
                        </div>
                    </article>

                    <article className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-3">
                            <span className="font-normal text-primary-soft text-[13px] leading-[18px]">
                                Unit Ekstrakurikuler
                            </span>
                            <div className="w-10 h-10 rounded-[24px] bg-primary flex items-center justify-center shrink-0">
                                <img src="/images/admin/dashboard/kpi-ekskul.svg" alt="" width={20} height={20} className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="pt-3">
                            <p className="font-bold text-primary text-[32px] leading-[38px] tracking-[-0.5px]">
                                {totalEkstrakurikuler}
                            </p>
                        </div>
                        <div className="pt-3">
                            <span className="font-semibold text-primary-soft text-xs leading-4">
                                {jumlahKategoriEkskul} kategori aktif
                            </span>
                        </div>
                    </article>

                    <article className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-3">
                            <span className="font-normal text-primary-soft text-[13px] leading-[18px]">
                                Data Prestasi Siswa
                            </span>
                            <div className="w-10 h-10 rounded-[24px] bg-primary flex items-center justify-center shrink-0">
                                <img src="/images/admin/dashboard/kpi-prestasi.svg" alt="" width={20} height={20} className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="pt-3">
                            <p className="font-bold text-primary text-[32px] leading-[38px] tracking-[-0.5px]">
                                {Number(totalPrestasi).toLocaleString('id-ID')}
                                {totalPrestasi > 0 ? '+' : ''}
                            </p>
                        </div>
                        <div className="pt-3">
                            <span className="font-semibold text-primary-soft text-xs leading-4">
                                Tersinkron ke Beranda
                            </span>
                        </div>
                    </article>

                    <article
                        className="rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.08)] flex flex-col justify-between gap-3"
                        style={{ backgroundImage: 'linear-gradient(150deg, rgb(29, 46, 17) 0%, rgb(52, 79, 31) 100%)' }}
                    >
                        <div className="flex items-center justify-between gap-3">
                            <span className="font-normal text-surface-alt text-[13px] leading-[18px]">
                                Status PSB {jalurPpdbAktif?.academic_year || 'TP 2027/2028'}
                            </span>
                            <img src="/images/admin/dashboard/kpi-psb.svg" alt="" width={22} height={22} className="w-[22px] h-[22px] shrink-0" />
                        </div>
                        <div className="pt-2">
                            <p className="font-extrabold text-background text-2xl leading-[30px] tracking-[-0.4px]">
                                {jalurPpdbAktif?.tab_title || 'Jalur Tes'}
                            </p>
                        </div>
                        <div className="pt-2">
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent font-semibold text-primary-deep text-xs leading-4">
                                {(jalurPpdbAktif?.is_open ?? true) ? 'Publikasi Aktif' : 'Ditutup'}
                            </span>
                        </div>
                    </article>
                </section>

                {/* ROW 2: 2-Column Main Management Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <section className="lg:col-span-8 bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Publikasi Berita Terbaru
                            </h2>
                            <Link
                                href="/admin/publikasi/berita"
                                className="font-bold text-accent-dark text-[13px] tracking-[1.04px] leading-[18px] hover:underline whitespace-nowrap"
                            >
                                Kelola Semua Berita &rarr;
                            </Link>
                        </div>

                        <div className="border border-surface-alt rounded-[24px] overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-surface-alt/50 border-b border-surface-alt">
                                        <th className="px-4 py-4 font-semibold text-primary-soft text-xs tracking-[0.6px] uppercase">
                                            JUDUL ARTIKEL
                                        </th>
                                        <th className="px-4 py-4 font-semibold text-primary-soft text-xs tracking-[0.6px] uppercase whitespace-nowrap">
                                            TANGGAL
                                        </th>
                                        <th className="px-4 py-4 font-semibold text-primary-soft text-xs tracking-[0.6px] uppercase">
                                            STATUS
                                        </th>
                                        <th className="px-4 py-4 font-semibold text-primary-soft text-xs tracking-[0.6px] uppercase text-right">
                                            AKSI
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-surface-alt">
                                    {beritaTerbaru.length > 0 ? (
                                        beritaTerbaru.map((berita) => {
                                            const badge = STATUS_BADGES[berita.status] || STATUS_BADGES.draft;
                                            return (
                                                <tr key={berita.id} className="hover:bg-background/60 transition-colors">
                                                    <td className="px-4 py-3.5">
                                                        <div className="flex items-center gap-3 min-w-[220px]">
                                                            {berita.cover_image_url ? (
                                                                <img
                                                                    src={berita.cover_image_url}
                                                                    alt=""
                                                                    className="w-10 h-10 rounded-2xl object-cover shrink-0 bg-surface-alt"
                                                                />
                                                            ) : (
                                                                <div className="w-10 h-10 rounded-2xl bg-surface-alt/60 shrink-0" />
                                                            )}
                                                            <span className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px] line-clamp-1">
                                                                {berita.title}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3.5 font-normal text-primary-soft text-[13px] leading-[18px] whitespace-nowrap">
                                                        {berita.formatted_date}
                                                    </td>
                                                    <td className="px-4 py-3.5 whitespace-nowrap">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-semibold text-xs leading-4 ${badge.className}`}>
                                                            {badge.label}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                                                        <div className="inline-flex items-center gap-1.5">
                                                            <Link
                                                                href={`/admin/publikasi/berita/${berita.id}/edit`}
                                                                title="Sunting artikel"
                                                                className="p-1.5 rounded-2xl hover:bg-surface-alt/70 transition-colors"
                                                            >
                                                                <img src="/images/admin/dashboard/action-edit.svg" alt="Sunting" width={18} height={18} className="w-[18px] h-[18px]" />
                                                            </Link>
                                                            <a
                                                                href={`/berita/${berita.slug || berita.id}`}
                                                                title="Pratinjau artikel"
                                                                className="p-1.5 rounded-2xl hover:bg-surface-alt/70 transition-colors"
                                                            >
                                                                <img src="/images/admin/dashboard/action-eye.svg" alt="Pratinjau" width={18} height={18} className="w-[18px] h-[18px]" />
                                                            </a>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan={4} className="px-4 py-8 text-center text-[13px] font-semibold text-primary-soft">
                                                Belum ada artikel berita yang tersimpan.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <aside className="lg:col-span-4 bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
                        <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                            Pintasan Pembaruan Cepat
                        </h2>

                        <div className="flex flex-col gap-2.5 pt-1 pb-2">
                            <Link
                                href="/admin/beranda/statistik"
                                className="flex items-center justify-between gap-2 px-3.5 py-3 rounded-[24px] bg-background hover:bg-surface-alt/70 transition-colors"
                            >
                                <span className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Update Angka Statistik Beranda
                                </span>
                                <img src="/images/admin/dashboard/arrow-right.svg" alt="" width={18} height={18} className="w-[18px] h-[18px] shrink-0" />
                            </Link>

                            <Link
                                href="/admin/ppdb/jadwal"
                                className="flex items-center justify-between gap-2 px-3.5 py-3 rounded-[24px] bg-background hover:bg-surface-alt/70 transition-colors"
                            >
                                <span className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Edit Jadwal &amp; Biaya PSB
                                </span>
                                <img src="/images/admin/dashboard/arrow-right.svg" alt="" width={18} height={18} className="w-[18px] h-[18px] shrink-0" />
                            </Link>

                            <Link
                                href="/admin/kelembagaan/sebaran"
                                className="flex items-center justify-between gap-2 px-3.5 py-3 rounded-[24px] bg-background hover:bg-surface-alt/70 transition-colors"
                            >
                                <span className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Perbarui Sebaran Lulusan
                                </span>
                                <img src="/images/admin/dashboard/arrow-right.svg" alt="" width={18} height={18} className="w-[18px] h-[18px] shrink-0" />
                            </Link>
                        </div>

                        <hr className="border-surface-alt" />

                        <h3 className="pt-2 font-bold text-primary text-base leading-[22px] tracking-[-0.1px]">
                            Aktivitas Terakhir
                        </h3>

                        <ul className="flex flex-col gap-3">
                            {aktivitasTerakhir.length > 0 ? (
                                aktivitasTerakhir.map((log, index) => (
                                    <li key={log.id} className="flex items-start gap-2.5">
                                        <span
                                            className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                                                index === 0 ? 'bg-accent' : 'bg-primary'
                                            }`}
                                        />
                                        <p className="font-semibold text-primary-soft text-xs leading-[19.5px]">
                                            {log.user_name} — {log.status === 'success' ? 'Login berhasil' : 'Percobaan login'} ({log.time_ago})
                                        </p>
                                    </li>
                                ))
                            ) : (
                                <li className="text-xs text-primary-soft">Belum ada catatan aktivitas terbaru.</li>
                            )}
                        </ul>
                    </aside>
                </div>
            </div>
        </AdminLayout>
    );
}
