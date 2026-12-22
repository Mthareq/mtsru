import { Link } from '@inertiajs/react';
import PublikLayout from '../../../Layouts/PublikLayout';

export default function Show({ article = {}, related = [] }) {
    const paragraphs = String(article.content || '')
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean);

    const hasHtml = /<[a-z][\s\S]*>/i.test(article.content || '');

    return (
        <PublikLayout title={`${article.title || 'Berita'} — MTS Riyadlul Ulum`}>
            <article className="bg-background py-10 lg:py-14">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Breadcrumb */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary mb-6">
                        <Link href="/" className="hover:text-primary font-semibold">
                            Beranda
                        </Link>
                        <span>/</span>
                        <Link href="/berita" className="hover:text-primary font-semibold">
                            Berita
                        </Link>
                        <span>/</span>
                        <span className="text-primary font-bold truncate max-w-xs sm:max-w-md">
                            {article.title}
                        </span>
                    </div>

                    {/* Header */}
                    <header className="mb-7">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-accent-dark font-bold mb-3">
                            <span>{article.formatted_date}</span>
                            <span>&middot;</span>
                            <span>Oleh {article.author_name}</span>
                        </div>
                        <h1 className="font-extrabold text-2xl sm:text-4xl text-primary leading-tight tracking-tight">
                            {article.title}
                        </h1>
                        {article.excerpt && (
                            <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed">
                                {article.excerpt}
                            </p>
                        )}
                    </header>

                    {/* Cover Image */}
                    <div className="rounded-[24px] overflow-hidden bg-surface-alt border border-surface-alt aspect-[16/9] mb-8 shadow-sm">
                        <img
                            src={article.cover_image_url}
                            alt={article.title}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Content */}
                    <div className="rounded-[24px] bg-white border border-surface-alt p-6 sm:p-10 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                        {hasHtml ? (
                            <div
                                className="prose prose-sm sm:prose-base max-w-none text-text-main leading-relaxed space-y-4"
                                dangerouslySetInnerHTML={{ __html: article.content }}
                            />
                        ) : (
                            <div className="space-y-4 text-sm sm:text-[15px] text-text-main leading-relaxed">
                                {paragraphs.map((p, idx) => (
                                    <p key={idx}>{p}</p>
                                ))}
                            </div>
                        )}

                        <div className="mt-8 pt-6 border-t border-surface-alt">
                            <Link
                                href="/berita"
                                className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs px-5 py-2.5 transition-colors"
                            >
                                <span>&larr; Kembali ke Semua Berita</span>
                            </Link>
                        </div>
                    </div>

                    {/* Related News */}
                    {related.length > 0 && (
                        <section className="mt-12">
                            <h2 className="font-extrabold text-lg text-primary mb-5">
                                Berita Lainnya
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                {related.map((item) => (
                                    <Link
                                        key={item.id}
                                        href={`/berita/${item.slug}`}
                                        className="group rounded-[20px] bg-white border border-surface-alt hover:border-primary/40 overflow-hidden flex flex-col transition-all"
                                    >
                                        <div className="aspect-[4/3] bg-surface-alt/40 overflow-hidden">
                                            <img
                                                src={item.cover_image_url}
                                                alt={item.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <p className="text-[11px] font-bold text-accent-dark">
                                                {item.formatted_date}
                                            </p>
                                            <h3 className="mt-1 font-extrabold text-xs sm:text-sm text-primary line-clamp-2 group-hover:text-primary-hover">
                                                {item.title}
                                            </h3>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </article>
        </PublikLayout>
    );
}
