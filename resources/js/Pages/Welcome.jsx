import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';

const GLOBE_LATITUDES = [-70, -45, -20, 0, 20, 45, 70];
const GLOBE_LONGITUDES = Array.from({ length: 12 }, (_, i) => i * 30);
const GLOBE_RADIUS = 92;

export default function Welcome({ auth }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <>
            <Head title="McLaren Foundation - Transforming Lives in the world" />
            <div className="bg-alabaster text-stone-900 selection:bg-emerald-900 selection:text-white antialiased">
                <div className="relative min-h-screen">
                    <div className="relative w-full">
                        {/* Header */}
                        <header className="absolute top-0 left-0 right-0 z-50 py-5 border-b border-stone-200/60 bg-alabaster/80 backdrop-blur-md">
                            <div className="max-w-7xl mx-auto px-6">
                                <div className="flex items-center justify-between">
                                    {/* Logo */}
                                    <Link href="/" className="flex items-center space-x-3">
                                        <div className="bg-emerald-900 text-amber-300 p-2.5 rounded-xl shadow-sm ring-1 ring-emerald-950/10">
                                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                                                <path d="M0 3.5C-0.8 2 -3 2 -3 -0.5C-3 -2.3 -1.5 -3.3 0 -1.2C1.5 -3.3 3 -2.3 3 -0.5C3 2 0.8 2 0 3.5Z" transform="translate(12 8.5)" />
                                                <path d="M0 3.5C-0.8 2 -3 2 -3 -0.5C-3 -2.3 -1.5 -3.3 0 -1.2C1.5 -3.3 3 -2.3 3 -0.5C3 2 0.8 2 0 3.5Z" transform="translate(12 15.5) rotate(180)" />
                                            </svg>
                                        </div>
                                        <div>
                                            <span className="block text-xl sm:text-2xl font-bold tracking-tight text-stone-900 leading-none">McLaren Foundation</span>
                                            <span className="block text-xs font-medium tracking-wide text-stone-500 mt-1">Empowering the world</span>
                                        </div>
                                    </Link>

                                    {/* Desktop Navigation Menu */}
                                    <nav className="hidden md:flex items-center space-x-8">
                                        <a href="#" className="text-emerald-950 font-semibold py-1 border-b-2 border-emerald-800 transition-colors">
                                            Home
                                        </a>
                                        <Link href="/our-story" className="text-stone-600 hover:text-emerald-900 font-medium py-1 border-b-2 border-transparent hover:border-emerald-800/40 transition-colors">
                                            Our Story
                                        </Link>
                                        <Link href="/gallery" className="text-stone-600 hover:text-emerald-900 font-medium py-1 border-b-2 border-transparent hover:border-emerald-800/40 transition-colors">
                                            Gallery
                                        </Link>
                                    </nav>

                                    {/* Desktop Auth Links */}
                                    <div className="hidden md:flex items-center space-x-4">
                                        {auth.user ? (
                                            <Link
                                                href={route('dashboard')}
                                                className="bg-emerald-900 text-white px-5 py-2.5 rounded-lg hover:bg-emerald-800 shadow-sm hover:shadow transition-all font-medium text-sm"
                                            >
                                                Dashboard
                                            </Link>
                                        ) : (
                                            <>
                                                <Link
                                                    href={route('login')}
                                                    className="text-stone-700 hover:text-emerald-900 px-3.5 py-2 rounded-lg transition-colors font-medium"
                                                >
                                                    Log in
                                                </Link>
                                                <Link
                                                    href={route('register')}
                                                    className="bg-emerald-900 text-white px-5 py-2.5 rounded-lg hover:bg-emerald-800 shadow-sm hover:shadow transition-all font-medium text-sm"
                                                >
                                                    Register
                                                </Link>
                                            </>
                                        )}
                                    </div>

                                    {/* Mobile Menu Button */}
                                    <button
                                        type="button"
                                        className="md:hidden bg-emerald-900 text-white p-2.5 rounded-lg shadow-sm"
                                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                        aria-label="Toggle navigation menu"
                                        aria-expanded={mobileMenuOpen}
                                        aria-controls="mobile-menu"
                                    >
                                        {mobileMenuOpen ? (
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                            </svg>
                                        ) : (
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                                            </svg>
                                        )}
                                    </button>
                                </div>

                                {/* Mobile Menu */}
                                {mobileMenuOpen && (
                                    <div id="mobile-menu" className="md:hidden mt-6 bg-white rounded-2xl shadow-lg border border-stone-200">
                                        <div className="px-6 py-4 space-y-4">
                                            {/* Mobile Navigation */}
                                            <div className="space-y-3">
                                                <a href="#" onClick={() => setMobileMenuOpen(false)} className="block text-emerald-900 font-semibold transition-colors pb-2 border-b-2 border-emerald-800">
                                                    Home
                                                </a>
                                                <Link href="/our-story" onClick={() => setMobileMenuOpen(false)} className="block text-stone-600 hover:text-emerald-900 font-medium transition-colors pb-2 border-b-2 border-transparent">
                                                    Our Story
                                                </Link>
                                                <Link href="/gallery" onClick={() => setMobileMenuOpen(false)} className="block text-stone-600 hover:text-emerald-900 font-medium transition-colors pb-2 border-b-2 border-transparent">
                                                    Gallery
                                                </Link>
                                            </div>

                                            {/* Mobile Auth Links */}
                                            <div className="pt-4 border-t border-stone-200 space-y-3">
                                                {auth.user ? (
                                                    <Link
                                                        href={route('dashboard')}
                                                        onClick={() => setMobileMenuOpen(false)}
                                                        className="block w-full bg-emerald-900 text-white px-4 py-3 rounded-lg hover:bg-emerald-800 transition-all shadow-sm text-center font-medium"
                                                    >
                                                        Dashboard
                                                    </Link>
                                                ) : (
                                                    <>
                                                        <Link
                                                            href={route('login')}
                                                            onClick={() => setMobileMenuOpen(false)}
                                                            className="block w-full text-stone-700 hover:text-emerald-900 px-4 py-3 rounded-lg transition-colors font-medium text-center border border-stone-300 hover:bg-stone-50"
                                                        >
                                                            Log in
                                                        </Link>
                                                        <Link
                                                            href={route('register')}
                                                            onClick={() => setMobileMenuOpen(false)}
                                                            className="block w-full bg-emerald-900 text-white px-4 py-3 rounded-lg hover:bg-emerald-800 transition-all shadow-sm font-medium text-center"
                                                        >
                                                            Register
                                                        </Link>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </header>

                        {/* Hero Section */}
                        <section className="relative pt-32 pb-24 lg:pt-44 lg:pb-32 overflow-hidden">
                            {/* Hero background image — full width, right-aligned */}
                            <div className="absolute inset-0">
                                <img
                                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1920&q=80"
                                    alt=""
                                    aria-hidden="true"
                                    className="w-full h-full object-cover object-right"
                                />
                            </div>

                            <div className="relative max-w-7xl mx-auto px-6">
                                <div className="max-w-xl text-center lg:text-left">
                                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 mb-6 tracking-tight leading-[1.1]">
                                        Transforming Lives<br />
                                        <span className="text-emerald-800">Across the World</span>
                                    </h1>
                                    <p className="text-lg sm:text-xl text-stone-600 mb-8 leading-relaxed">
                                        The McLaren Foundation is dedicated to empowering communities in the world through sustainable philanthropy, education, and healthcare initiatives.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                        <button className="bg-emerald-900 text-white px-8 py-4 rounded-xl hover:bg-emerald-800 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 font-semibold text-base sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2">
                                            Learn Our Mission
                                        </button>
                                        <button className="bg-white border border-stone-300 text-stone-800 px-8 py-4 rounded-xl hover:border-emerald-800 hover:text-emerald-900 hover:bg-white shadow-sm hover:-translate-y-0.5 transition-all duration-200 font-semibold text-base sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2">
                                            Make a Difference
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </section>

                        {/* Our Impact Section */}
                        <section className="py-24 bg-sand border-y border-stone-200/60">
                            <div className="max-w-7xl mx-auto px-6">
                                <div className="text-center mb-16">
                                    <h3 className="font-display text-4xl font-bold text-stone-900 mb-4 tracking-tight">Our Impact</h3>
                                    <p className="text-xl text-stone-600 max-w-3xl mx-auto">
                                        Through strategic partnerships and community-led initiatives, we're making a lasting difference across the world
                                    </p>
                                </div>
                                <div className="grid md:grid-cols-3 gap-8">
                                    <div className="group relative overflow-hidden bg-white rounded-2xl p-8 lg:p-10 border border-stone-200/80 border-t-4 border-t-emerald-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                        <div className="w-14 h-14 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-900/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-emerald-900 group-hover:text-white transition-colors duration-300">
                                            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                                <path d="M22 10v6" />
                                                <path d="M6 12v3.5c0 .9 2.69 1.5 6 1.5s6-.6 6-1.5V12" />
                                            </svg>
                                        </div>
                                        <h4 className="text-2xl font-bold text-stone-900 mb-3 text-center">Education</h4>
                                        <p className="text-stone-600 text-center leading-relaxed text-base">
                                            Building schools and providing educational resources to empower the next generation with knowledge and skills for a brighter future.
                                        </p>
                                    </div>
                                    <div className="group relative overflow-hidden bg-white rounded-2xl p-8 lg:p-10 border border-stone-200/80 border-t-4 border-t-emerald-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                        <div className="w-14 h-14 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-900/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-emerald-900 group-hover:text-white transition-colors duration-300">
                                            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                                <path d="M3.5 12h4l1.5-3 2.5 6 1.5-3h7.5" />
                                            </svg>
                                        </div>
                                        <h4 className="text-2xl font-bold text-stone-900 mb-3 text-center">Healthcare</h4>
                                        <p className="text-stone-600 text-center leading-relaxed text-base">
                                            Establishing medical facilities and providing essential healthcare services to improve the well-being of communities across the region.
                                        </p>
                                    </div>
                                    <div className="group relative overflow-hidden bg-white rounded-2xl p-8 lg:p-10 border border-stone-200/80 border-t-4 border-t-emerald-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                        <div className="w-14 h-14 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-900/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-emerald-900 group-hover:text-white transition-colors duration-300">
                                            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="M3 17l6-6 4 4 7-7" />
                                                <path d="M14 7h6v6" />
                                            </svg>
                                        </div>
                                        <h4 className="text-2xl font-bold text-stone-900 mb-3 text-center">Economic Development</h4>
                                        <p className="text-stone-600 text-center leading-relaxed text-base">
                                            Supporting local entrepreneurs and sustainable business initiatives that create jobs and foster economic growth in communities.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Globe Section */}
                        <section className="relative py-16 bg-alabaster">
                            <div className="flex justify-center px-6">
                                <div className="relative overflow-hidden w-full max-w-sm sm:max-w-md aspect-square bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 rounded-3xl shadow-2xl p-8 ring-1 ring-white/10 flex flex-col items-center justify-center">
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
                                    <p className="text-emerald-100 text-lg font-medium">Interactive Map of the World</p>
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30 mt-3">Coming Soon</span>
                                </div>
                            </div>
                        </section>

                        {/* Statistics Section */}
                        <section className="relative overflow-hidden py-24 bg-emerald-950 text-white border-y border-emerald-900">
                            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.12),transparent_70%)] pointer-events-none"></div>
                            <div className="max-w-7xl mx-auto px-6">
                                <div className="text-center mb-16">
                                    <h3 className="font-display text-4xl font-bold mb-4 tracking-tight">Making a Difference Together</h3>
                                    <p className="text-xl text-emerald-100/80 max-w-3xl mx-auto">
                                        Our commitment to the world is measured not just in resources invested, but in lives transformed
                                    </p>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-0 md:divide-x md:divide-emerald-800/60">
                                    <div className="text-center px-4">
                                        <div className="text-4xl sm:text-5xl font-extrabold text-amber-300 tracking-tight tabular-nums mb-2">150+</div>
                                        <div className="text-sm sm:text-base font-medium text-emerald-100/80 tracking-wide">Communities Served</div>
                                    </div>
                                    <div className="text-center px-4">
                                        <div className="text-4xl sm:text-5xl font-extrabold text-amber-300 tracking-tight tabular-nums mb-2">50,000+</div>
                                        <div className="text-sm sm:text-base font-medium text-emerald-100/80 tracking-wide">Lives Impacted</div>
                                    </div>
                                    <div className="text-center px-4">
                                        <div className="text-4xl sm:text-5xl font-extrabold text-amber-300 tracking-tight tabular-nums mb-2">25</div>
                                        <div className="text-sm sm:text-base font-medium text-emerald-100/80 tracking-wide">Countries Reached</div>
                                    </div>
                                    <div className="text-center px-4">
                                        <div className="text-4xl sm:text-5xl font-extrabold text-amber-300 tracking-tight tabular-nums mb-2">$2M+</div>
                                        <div className="text-sm sm:text-base font-medium text-emerald-100/80 tracking-wide">Funds Distributed</div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Call to Action Section */}
                        <section className="py-24">
                            <div className="max-w-4xl mx-auto px-6 text-center">
                                <h3 className="font-display text-4xl font-bold text-stone-900 mb-6 tracking-tight">Join Our Mission</h3>
                                <p className="text-xl text-stone-600 mb-10 leading-relaxed">
                                    Every contribution, no matter the size, helps us create lasting change in the world. 
                                    Together, we can build stronger communities, healthier families, and brighter futures.
                                </p>
                                <div className="flex flex-wrap justify-center gap-4">
                                    <button className="bg-amber-600 text-white px-9 py-4 rounded-xl hover:bg-amber-500 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 font-semibold text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2">
                                        Donate Now
                                    </button>
                                    <button className="border-2 border-emerald-900 text-emerald-900 px-9 py-4 rounded-xl hover:bg-emerald-900 hover:text-white hover:-translate-y-0.5 transition-all duration-200 font-semibold text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2">
                                        Volunteer
                                    </button>
                                    <button className="text-stone-700 hover:text-stone-900 bg-stone-200/50 hover:bg-stone-200 px-9 py-4 rounded-xl transition-all duration-200 font-semibold text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 focus-visible:ring-offset-2">
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        </section>

                        {/* Footer */}
                        <footer className="bg-ink text-stone-200 py-16 border-t border-emerald-900/50">
                            <div className="max-w-7xl mx-auto px-6">
                                <div className="grid md:grid-cols-4 gap-8">
                                    <div className="md:col-span-2">
                                        <div className="flex items-center space-x-3 mb-6">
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
                                        <p className="text-stone-300 leading-relaxed mb-6 max-w-md">
                                            Dedicated to creating sustainable change through education, healthcare, and economic development across the world.
                                        </p>
                                    </div>
                                    <div>
                                        <h5 className="text-xs font-semibold uppercase tracking-wider text-amber-300/90 mb-5">Our Programs</h5>
                                        <ul className="space-y-3 text-sm text-stone-300">
                                            <li><a href="#" className="hover:text-white transition-colors duration-150">Education Initiative</a></li>
                                            <li><a href="#" className="hover:text-white transition-colors duration-150">Healthcare Access</a></li>
                                            <li><a href="#" className="hover:text-white transition-colors duration-150">Economic Development</a></li>
                                            <li><a href="#" className="hover:text-white transition-colors duration-150">Community Partnerships</a></li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h5 className="text-xs font-semibold uppercase tracking-wider text-amber-300/90 mb-5">Get Involved</h5>
                                        <ul className="space-y-3 text-sm text-stone-300">
                                            <li><a href="#" className="hover:text-white transition-colors duration-150">Donate</a></li>
                                            <li><a href="#" className="hover:text-white transition-colors duration-150">Volunteer</a></li>
                                            <li><a href="#" className="hover:text-white transition-colors duration-150">Partner with Us</a></li>
                                            <li><a href="#" className="hover:text-white transition-colors duration-150">Newsletter</a></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-stone-400">
                                    <p>
                                        © 2024 McLaren Foundation. All rights reserved. Making a difference in the world.
                                    </p>
                                </div>
                            </div>
                        </footer>
                    </div>
                </div>
            </div>
        </>
    );
}
