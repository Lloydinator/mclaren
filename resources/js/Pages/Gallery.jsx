import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Gallery({ images }) {
    const [filter, setFilter] = useState('All');
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const scrollRef = useRef(null);
    const lastIndexRef = useRef(0);
    const lastWheelRef = useRef(0);

    const categories = useMemo(
        () => ['All', ...new Set(images.map((image) => image.category).filter(Boolean))],
        [images]
    );

    const filteredImages = useMemo(
        () => (filter === 'All' ? images : images.filter((image) => image.category === filter)),
        [images, filter]
    );

    const updateCards = useCallback(() => {
        const el = scrollRef.current;
        if (!el) return;

        const cards = el.querySelectorAll('[data-card]');
        if (cards.length === 0) return;

        const center = el.scrollLeft + el.clientWidth / 2;
        let closest = 0;
        let minDist = Infinity;

        cards.forEach((card, index) => {
            const cardCenter = card.offsetLeft + card.offsetWidth / 2;
            const distance = Math.abs(cardCenter - center);
            const normalized = Math.min(distance / (el.clientWidth * 0.6), 1);
            const scale = 1 - normalized * 0.26;
            const opacity = 1 - normalized * 0.45;

            card.style.transform = `scale(${scale.toFixed(3)})`;
            card.style.opacity = opacity.toFixed(3);

            if (distance < minDist) {
                minDist = distance;
                closest = index;
            }
        });

        if (closest !== lastIndexRef.current) {
            lastIndexRef.current = closest;
            setActiveIndex(closest);
        }
    }, []);

    const goToIndex = useCallback((index) => {
        const el = scrollRef.current;
        if (!el) return;

        const cards = el.querySelectorAll('[data-card]');
        if (cards.length === 0) return;

        const clamped = Math.max(0, Math.min(index, cards.length - 1));
        const card = cards[clamped];
        const left = card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2;
        el.scrollTo({ left, behavior: 'smooth' });
    }, []);

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        const onWheel = (event) => {
            event.preventDefault();
            const now = Date.now();
            if (now - lastWheelRef.current < 700) return;

            const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
            if (delta === 0) return;

            lastWheelRef.current = now;
            goToIndex(lastIndexRef.current + (delta > 0 ? 1 : -1));
        };

        updateCards();
        el.addEventListener('scroll', updateCards, { passive: true });
        el.addEventListener('wheel', onWheel, { passive: false });
        window.addEventListener('resize', updateCards);

        return () => {
            el.removeEventListener('scroll', updateCards);
            el.removeEventListener('wheel', onWheel);
            window.removeEventListener('resize', updateCards);
        };
    }, [goToIndex, updateCards]);

    useEffect(() => {
        lastIndexRef.current = 0;
        setActiveIndex(0);
        scrollRef.current?.scrollTo({ left: 0, behavior: 'auto' });
        requestAnimationFrame(updateCards);
    }, [filter, updateCards]);

    useEffect(() => {
        if (lightboxIndex === null) return;

        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                setLightboxIndex(null);
            } else if (event.key === 'ArrowRight') {
                setLightboxIndex((index) => (index + 1) % filteredImages.length);
            } else if (event.key === 'ArrowLeft') {
                setLightboxIndex((index) => (index - 1 + filteredImages.length) % filteredImages.length);
            }
        };

        window.addEventListener('keydown', onKeyDown);

        return () => {
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [lightboxIndex, filteredImages.length]);

    const activeImage = filteredImages[activeIndex];
    const lightboxImage = lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

    return (
        <>
            <Head title="Gallery" />
            <div className="relative h-screen w-full overflow-hidden bg-emerald-950 text-white antialiased selection:bg-amber-400 selection:text-emerald-950">
                {/* Animated Background */}
                <div className="absolute inset-0 z-0" aria-hidden="true">
                    {filteredImages.map((image, index) => (
                        <img
                            key={image.id}
                            src={image.image_url}
                            alt=""
                            loading="lazy"
                            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${index === activeIndex ? 'opacity-100' : 'opacity-0'}`}
                        />
                    ))}
                    <div className="absolute inset-0 bg-emerald-950/10"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/70 via-transparent to-emerald-950/85"></div>
                </div>

                {/* Header */}
                <header className="absolute inset-x-0 top-0 z-40">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-3">
                            <div className="bg-emerald-900/70 text-amber-300 p-2 rounded-xl shadow-sm ring-1 ring-white/10 backdrop-blur-sm">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                                    <path d="M0 3.5C-0.8 2 -3 2 -3 -0.5C-3 -2.3 -1.5 -3.3 0 -1.2C1.5 -3.3 3 -2.3 3 -0.5C3 2 0.8 2 0 3.5Z" transform="translate(12 8.5)" />
                                    <path d="M0 3.5C-0.8 2 -3 2 -3 -0.5C-3 -2.3 -1.5 -3.3 0 -1.2C1.5 -3.3 3 -2.3 3 -0.5C3 2 0.8 2 0 3.5Z" transform="translate(12 15.5) rotate(180)" />
                                </svg>
                            </div>
                            <span className="block text-lg sm:text-xl font-bold tracking-tight text-white leading-none">McLaren Foundation</span>
                        </Link>
                        <nav className="flex items-center space-x-8">
                            <Link href="/" className="text-stone-300 hover:text-white font-medium py-1 border-b-2 border-transparent hover:border-amber-300/60 transition-colors">
                                Home
                            </Link>
                            <Link href="/our-story" className="text-stone-300 hover:text-white font-medium py-1 border-b-2 border-transparent hover:border-amber-300/60 transition-colors">
                                Our Story
                            </Link>
                            <Link href="/gallery" className="text-white font-semibold py-1 border-b-2 border-amber-300 transition-colors">
                                Gallery
                            </Link>
                        </nav>
                    </div>
                </header>

                {/* Category Filter */}
                <div className="absolute inset-x-0 top-20 z-30 flex flex-wrap justify-center gap-3 px-6">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setFilter(category)}
                            className={
                                filter === category
                                    ? 'bg-amber-400 text-emerald-950 px-4 py-2 rounded-full text-sm font-semibold shadow-md transition-colors duration-200'
                                    : 'bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-colors duration-200'
                            }
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Horizontal Scroll */}
                <div
                    ref={scrollRef}
                    tabIndex={0}
                    onKeyDown={(event) => {
                        if (event.key === 'ArrowRight') goToIndex(lastIndexRef.current + 1);
                        if (event.key === 'ArrowLeft') goToIndex(lastIndexRef.current - 1);
                    }}
                    className="absolute inset-0 z-10 flex items-center overflow-x-auto snap-x snap-mandatory no-scrollbar pb-32 focus:outline-none"
                >
                    <div className="shrink-0 w-[50vw]"></div>
                    {filteredImages.map((image, index) => (
                        <div
                            key={image.id}
                            data-card
                            className="snap-center shrink-0 w-[72vw] sm:w-[46vw] lg:w-[28vw] px-3 will-change-transform"
                        >
                            <button
                                type="button"
                                onClick={() => setLightboxIndex(index)}
                                className="group relative block w-full overflow-hidden rounded-2xl bg-stone-800 shadow-xl ring-1 ring-white/15 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 transition-shadow duration-300 text-left"
                                aria-label={`View ${image.title}`}
                            >
                                <div className="aspect-[4/3] overflow-hidden">
                                    <img
                                        src={image.image_url}
                                        alt={image.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute inset-x-0 bottom-0 p-4">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1">
                                        {image.category}
                                    </span>
                                    <h3 className="text-base font-semibold text-white leading-snug">{image.title}</h3>
                                </div>
                            </button>
                        </div>
                    ))}
                    <div className="shrink-0 w-[50vw]"></div>
                </div>

                {/* Prev / Next Arrows */}
                <button
                    type="button"
                    onClick={() => goToIndex(lastIndexRef.current - 1)}
                    disabled={activeIndex === 0}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200"
                    aria-label="Previous image"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button
                    type="button"
                    onClick={() => goToIndex(lastIndexRef.current + 1)}
                    disabled={activeIndex === filteredImages.length - 1}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200"
                    aria-label="Next image"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Caption + Dots */}
                <div className="absolute inset-x-0 bottom-8 z-30 flex flex-col items-center gap-5 px-6">
                    {activeImage && (
                        <div className="text-center max-w-xl">
                            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-300">
                                {activeImage.category}
                            </span>
                            <h3 className="text-2xl sm:text-3xl font-semibold text-white mt-1">{activeImage.title}</h3>
                            {activeImage.description && (
                                <p className="text-stone-300 mt-2">{activeImage.description}</p>
                            )}
                        </div>
                    )}
                    <div className="flex justify-center gap-2">
                        {filteredImages.map((image, index) => (
                            <button
                                key={image.id}
                                type="button"
                                onClick={() => goToIndex(index)}
                                aria-label={`Go to ${image.title}`}
                                className={`h-2 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-8 bg-amber-400' : 'w-2 bg-white/40 hover:bg-white/70'}`}
                            ></button>
                        ))}
                    </div>
                </div>

                {/* Lightbox Overlay */}
                {lightboxImage && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/95 backdrop-blur-sm p-4 sm:p-8"
                        onClick={() => setLightboxIndex(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={lightboxImage.title}
                    >
                        <button
                            type="button"
                            onClick={() => setLightboxIndex(null)}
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
                                setLightboxIndex((index) => (index - 1 + filteredImages.length) % filteredImages.length);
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
                                setLightboxIndex((index) => (index + 1) % filteredImages.length);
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
                                src={lightboxImage.image_url}
                                alt={lightboxImage.title}
                                className="w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
                            />
                            <figcaption className="mt-5 text-center">
                                {lightboxImage.category && (
                                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1">
                                        {lightboxImage.category}
                                    </span>
                                )}
                                <h3 className="text-xl sm:text-2xl font-semibold text-white">{lightboxImage.title}</h3>
                                {lightboxImage.description && (
                                    <p className="text-stone-300 mt-2 max-w-xl mx-auto">{lightboxImage.description}</p>
                                )}
                            </figcaption>
                        </figure>
                    </div>
                )}
            </div>
        </>
    );
}
