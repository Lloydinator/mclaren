import { useEffect, useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Gallery({ images }) {
    const [filter, setFilter] = useState('All');
    const [activeIndex, setActiveIndex] = useState(null);

    const categories = useMemo(
        () => ['All', ...new Set(images.map((image) => image.category).filter(Boolean))],
        [images]
    );

    const filteredImages = useMemo(
        () => (filter === 'All' ? images : images.filter((image) => image.category === filter)),
        [images, filter]
    );

    useEffect(() => {
        if (activeIndex === null) return;

        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                setActiveIndex(null);
            } else if (event.key === 'ArrowRight') {
                setActiveIndex((index) => (index + 1) % filteredImages.length);
            } else if (event.key === 'ArrowLeft') {
                setActiveIndex((index) => (index - 1 + filteredImages.length) % filteredImages.length);
            }
        };

        window.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';

        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = '';
        };
    }, [activeIndex, filteredImages.length]);

    const activeImage = activeIndex !== null ? filteredImages[activeIndex] : null;

    return (
        <>
            <Head title="Gallery" />
            <div className="min-h-screen bg-alabaster text-stone-900 antialiased selection:bg-emerald-900 selection:text-white">
                {/* Header */}
                <header className="sticky top-0 z-40 border-b border-stone-200/60 bg-alabaster/80 backdrop-blur-md">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-3">
                            <div className="bg-emerald-900 text-amber-300 p-2 rounded-xl shadow-sm ring-1 ring-emerald-950/10">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z"/>
                                    <path d="M12 22L10.91 15.74L2 15L10.91 14.26L12 8L13.09 14.26L22 15L13.09 15.74L12 22Z"/>
                                </svg>
                            </div>
                            <span className="block text-lg sm:text-xl font-bold tracking-tight text-stone-900 leading-none">McLaren Foundation</span>
                        </Link>
                        <nav className="flex items-center space-x-8">
                            <Link href="/" className="text-stone-600 hover:text-emerald-900 font-medium py-1 border-b-2 border-transparent hover:border-emerald-800/40 transition-colors">
                                Home
                            </Link>
                            <Link href="/gallery" className="text-emerald-950 font-semibold py-1 border-b-2 border-emerald-800 transition-colors">
                                Gallery
                            </Link>
                        </nav>
                    </div>
                </header>

                {/* Intro */}
                <section className="py-16 sm:py-20">
                    <div className="max-w-7xl mx-auto px-6 text-center">
                        <h1 className="font-display text-4xl sm:text-5xl font-bold text-stone-900 mb-4 tracking-tight leading-[1.1]">
                            Our Work in Pictures
                        </h1>
                        <p className="text-lg text-stone-600 max-w-2xl mx-auto">
                            Explore the moments of change made possible by our community of supporters, partners, and volunteers.
                        </p>
                    </div>
                </section>

                {/* Category Filter */}
                <div className="max-w-7xl mx-auto px-6 pb-8">
                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setFilter(category)}
                                className={
                                    filter === category
                                        ? 'bg-emerald-900 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm transition-colors duration-200'
                                        : 'bg-white text-stone-600 px-4 py-2 rounded-full text-sm font-medium border border-stone-200 hover:border-emerald-800 hover:text-emerald-900 transition-colors duration-200'
                                }
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <section className="pb-24">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredImages.map((image, index) => (
                                <button
                                    key={image.id}
                                    type="button"
                                    onClick={() => setActiveIndex(index)}
                                    className="group relative overflow-hidden rounded-2xl bg-stone-200 shadow-sm hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 transition-shadow duration-300 text-left"
                                    aria-label={`View ${image.title}`}
                                >
                                    <div className="aspect-[4/3] overflow-hidden">
                                        <img
                                            src={image.image_url}
                                            alt={image.title}
                                            loading="lazy"
                                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <div className="absolute inset-x-0 bottom-0 p-5 translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                                        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1">
                                            {image.category}
                                        </span>
                                        <h3 className="text-lg font-semibold text-white leading-snug">{image.title}</h3>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Lightbox Overlay */}
                {activeImage && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/90 backdrop-blur-sm p-4 sm:p-8"
                        onClick={() => setActiveIndex(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={activeImage.title}
                    >
                        <button
                            type="button"
                            onClick={() => setActiveIndex(null)}
                            className="absolute top-5 right-5 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors duration-200"
                            aria-label="Close"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <button
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                setActiveIndex((index) => (index - 1 + filteredImages.length) % filteredImages.length);
                            }}
                            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors duration-200"
                            aria-label="Previous image"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        <button
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                setActiveIndex((index) => (index + 1) % filteredImages.length);
                            }}
                            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors duration-200"
                            aria-label="Next image"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        <figure
                            className="max-w-4xl w-full"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <img
                                src={activeImage.image_url}
                                alt={activeImage.title}
                                className="w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
                            />
                            <figcaption className="mt-5 text-center">
                                {activeImage.category && (
                                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1">
                                        {activeImage.category}
                                    </span>
                                )}
                                <h3 className="text-xl sm:text-2xl font-semibold text-white">{activeImage.title}</h3>
                                {activeImage.description && (
                                    <p className="text-stone-300 mt-2 max-w-xl mx-auto">{activeImage.description}</p>
                                )}
                            </figcaption>
                        </figure>
                    </div>
                )}
            </div>
        </>
    );
}
