import { Head, Link } from '@inertiajs/react';

const GLOBE_LATITUDES = [-70, -45, -20, 0, 20, 45, 70];
const GLOBE_LONGITUDES = Array.from({ length: 12 }, (_, i) => i * 30);
const GLOBE_RADIUS = 92;

export default function OurStory() {
    return (
        <>
            <Head title="Our Story" />
            <div className="bg-alabaster text-stone-900 antialiased selection:bg-emerald-900 selection:text-white">
                {/* Header */}
                <header className="sticky top-0 z-40 border-b border-stone-200/60 bg-alabaster/80 backdrop-blur-md">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-3">
                            <div className="bg-emerald-900 text-amber-300 p-2 rounded-xl shadow-sm ring-1 ring-emerald-950/10">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                                    <path d="M0 3.5C-0.8 2 -3 2 -3 -0.5C-3 -2.3 -1.5 -3.3 0 -1.2C1.5 -3.3 3 -2.3 3 -0.5C3 2 0.8 2 0 3.5Z" transform="translate(12 8.5)" />
                                    <path d="M0 3.5C-0.8 2 -3 2 -3 -0.5C-3 -2.3 -1.5 -3.3 0 -1.2C1.5 -3.3 3 -2.3 3 -0.5C3 2 0.8 2 0 3.5Z" transform="translate(12 15.5) rotate(180)" />
                                </svg>
                            </div>
                            <span className="block text-lg sm:text-xl font-bold tracking-tight text-stone-900 leading-none">McLaren Foundation</span>
                        </Link>
                        <nav className="flex items-center space-x-8">
                            <Link href="/" className="text-stone-600 hover:text-emerald-900 font-medium py-1 border-b-2 border-transparent hover:border-emerald-800/40 transition-colors">
                                Home
                            </Link>
                            <Link href="/our-story" className="text-emerald-950 font-semibold py-1 border-b-2 border-emerald-800 transition-colors">
                                Our Story
                            </Link>
                            <Link href="/gallery" className="text-stone-600 hover:text-emerald-900 font-medium py-1 border-b-2 border-transparent hover:border-emerald-800/40 transition-colors">
                                Gallery
                            </Link>
                        </nav>
                    </div>
                </header>

                {/* Hero */}
                <section className="relative overflow-hidden py-20 sm:py-24">
                    <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(6,78,59,0.07),transparent_60%)] pointer-events-none"></div>
                    <div className="max-w-7xl mx-auto px-6 text-center">
                        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-4">About Us</span>
                        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 mb-6 tracking-tight leading-[1.1]">
                            Our Story
                        </h1>
                        <p className="text-lg sm:text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
                            We are a community-driven foundation committed to creating lasting change through education, healthcare, and economic opportunity.
                        </p>
                    </div>
                </section>

                {/* Who We Are */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 mb-6 tracking-tight">Who We Are</h2>
                                <div className="space-y-4 text-stone-600 leading-relaxed">
                                    <p>
                                        The McLaren Foundation began as a small group of neighbors who believed that meaningful change starts close to home. Over the years we have grown into a network of partners, volunteers, and supporters working side by side.
                                    </p>
                                    <p>
                                        Our work is guided by a simple idea: that every community holds the talent, energy, and wisdom to shape its own future. We simply help clear the path by providing resources, training, and steady encouragement along the way.
                                    </p>
                                    <p>
                                        Today we operate across dozens of communities, but our approach has never changed. We listen first, collaborate closely, and celebrate every milestone together with the people we serve.
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-center">
                                <div className="relative overflow-hidden w-full max-w-md aspect-square bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 rounded-3xl shadow-2xl p-8 ring-1 ring-white/10 flex flex-col items-center justify-center">
                                    <div className="mb-6" style={{ perspective: '600px' }}>
                                        <div className="globe-3d relative w-48 h-48">
                                            {GLOBE_LATITUDES.map((lat) => (
                                                <div
                                                    key={lat}
                                                    className="absolute inset-0"
                                                    style={{
                                                        transformStyle: 'preserve-3d',
                                                        transform: `rotateX(${lat}deg)`,
                                                    }}
                                                >
                                                    {GLOBE_LONGITUDES.map((lon) => (
                                                        <div
                                                            key={lon}
                                                            className="globe-dot absolute rounded-full bg-amber-300"
                                                            style={{
                                                                width: 6,
                                                                height: 6,
                                                                top: '50%',
                                                                left: '50%',
                                                                marginTop: -3,
                                                                marginLeft: -3,
                                                                transform: `rotateY(${lon}deg) translateZ(${GLOBE_RADIUS}px)`,
                                                            }}
                                                        />
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-emerald-100 text-lg font-medium">Our Global Reach</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Mission & Vision */}
                <section className="py-20 bg-sand border-y border-stone-200/60">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-white rounded-2xl p-8 lg:p-10 border border-stone-200/80 border-t-4 border-t-emerald-800 shadow-sm">
                                <h3 className="font-display text-2xl font-bold text-stone-900 mb-4 tracking-tight">Our Mission</h3>
                                <p className="text-stone-600 leading-relaxed">
                                    As we explore the world and embrace the beauty, culture, and hospitality of different countries, we believe in giving something meaningful in return. Through acts of kindness, community support, and educational assistances, we aim to leave every destination a little better than we found it.
                                    To support schools, churches, children, families, and understanding communities in countries around the world through charitable contributions, educational resources, community projects, and humanitarian outreach.
                                </p>
                            </div>
                            <div className="bg-white rounded-2xl p-8 lg:p-10 border border-stone-200/80 border-t-4 border-t-emerald-800 shadow-sm">
                                <h3 className="font-display text-2xl font-bold text-stone-900 mb-4 tracking-tight">Our Vision</h3>
                                <p className="text-stone-600 leading-relaxed">
                                    To create a world where traveling and giving back go hand in hand. We believe that every country we visit has something beautiful to offer, and we have a responsibility to contribute to the communities that welcome us.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Our Values */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 mb-4 tracking-tight">Our Values</h2>
                            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
                                Exploring the world, touching lives, and leaving footprints of kindness.
                            </p>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {Object.entries({
                                Integrity: 'We hold ourselves to the highest standards and follow through on every commitment we make to the communities we serve.',
                                Compassion: 'We hold ourselves to the highest standards and follow through on every commitment we make to the communities we serve.',
                                Sustainability: 'We hold ourselves to the highest standards and follow through on every commitment we make to the communities we serve.',
                                Collaboration: 'We hold ourselves to the highest standards and follow through on every commitment we make to the communities we serve.',
                            }).map(([key, value]) => (
                                <div key={key} className="group bg-white rounded-2xl p-8 border border-stone-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                    <div className="w-14 h-14 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-900/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-900 group-hover:text-white transition-colors duration-300">
                                        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M0 3.5C-0.8 2 -3 2 -3 -0.5C-3 -2.3 -1.5 -3.3 0 -1.2C1.5 -3.3 3 -2.3 3 -0.5C3 2 0.8 2 0 3.5Z" transform="translate(12 10) scale(2.5)" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-stone-900 mb-3">{key}</h3>
                                    <p className="text-stone-600 leading-relaxed">
                                        {value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* History / Timeline */}
                <section className="py-20 bg-emerald-950 text-white">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Our Journey</h2>
                            <p className="text-xl text-emerald-100/80 max-w-2xl mx-auto">
                                Travel the world. Touch lives. Leave a legacy 
                            </p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { year: '2015', text: 'A handful of volunteers raised funds to open our first classroom, planting the seeds for everything that followed.' },
                                { year: '2019', text: 'We expanded into healthcare and economic programs, reaching hundreds of families across new regions.' },
                                { year: '2024', text: 'Our network now spans dozens of communities, with thousands of lives touched each year through our partners.' },
                            ].map((item) => (
                                <div key={item.year} className="text-center border border-emerald-800/60 rounded-2xl p-8 bg-white/[0.04]">
                                    <div className="text-4xl font-extrabold text-amber-300 tracking-tight tabular-nums mb-3">{item.year}</div>
                                    <p className="text-emerald-100/80 leading-relaxed">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="py-20">
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 mb-6 tracking-tight">Join Our Mission</h2>
                        <p className="text-xl text-stone-600 mb-10 leading-relaxed">
                            Whether you give your time, your resources, or your voice, you can help us build stronger communities and brighter futures.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/gallery" className="bg-emerald-900 text-white px-9 py-4 rounded-xl hover:bg-emerald-800 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 font-semibold text-lg">
                                See Our Work
                            </Link>
                            <Link href="/" className="border-2 border-emerald-900 text-emerald-900 px-9 py-4 rounded-xl hover:bg-emerald-900 hover:text-white hover:-translate-y-0.5 transition-all duration-200 font-semibold text-lg">
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-ink text-stone-200 py-16 border-t border-emerald-900/50">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div className="flex items-center space-x-3">
                                <div className="bg-emerald-900/80 ring-1 ring-emerald-700/50 text-amber-300 p-2.5 rounded-xl">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                                        <path d="M0 3.5C-0.8 2 -3 2 -3 -0.5C-3 -2.3 -1.5 -3.3 0 -1.2C1.5 -3.3 3 -2.3 3 -0.5C3 2 0.8 2 0 3.5Z" transform="translate(12 8.5)" />
                                        <path d="M0 3.5C-0.8 2 -3 2 -3 -0.5C-3 -2.3 -1.5 -3.3 0 -1.2C1.5 -3.3 3 -2.3 3 -0.5C3 2 0.8 2 0 3.5Z" transform="translate(12 15.5) rotate(180)" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold">McLaren Foundation</h4>
                                    <p className="text-amber-200 text-sm">Empowering the world</p>
                                </div>
                            </div>
                            <nav className="flex items-center space-x-8 text-sm text-stone-300">
                                <Link href="/" className="hover:text-white transition-colors duration-150">Home</Link>
                                <Link href="/our-story" className="hover:text-white transition-colors duration-150">Our Story</Link>
                                <Link href="/gallery" className="hover:text-white transition-colors duration-150">Gallery</Link>
                            </nav>
                        </div>
                        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-stone-400">
                            <p>© 2024 McLaren Foundation. All rights reserved. Making a difference in the world.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
