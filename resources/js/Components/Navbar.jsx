import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/our-story', label: 'Our Story' },
    { href: '/gallery', label: 'Gallery' },
];

function Logo() {
    return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 3.5C-0.8 2 -3 2 -3 -0.5C-3 -2.3 -1.5 -3.3 0 -1.2C1.5 -3.3 3 -2.3 3 -0.5C3 2 0.8 2 0 3.5Z" transform="translate(12 8.5)" />
            <path d="M0 3.5C-0.8 2 -3 2 -3 -0.5C-3 -2.3 -1.5 -3.3 0 -1.2C1.5 -3.3 3 -2.3 3 -0.5C3 2 0.8 2 0 3.5Z" transform="translate(12 15.5) rotate(180)" />
        </svg>
    );
}

export default function Navbar({ variant = 'light' }) {
    const { url, props } = usePage();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isDark = variant === 'dark';
    const user = props.auth?.user;
    const isActive = (href) => url === href;

    const desktopLinkClass = (href) => {
        if (isDark) {
            return isActive(href)
                ? 'text-white font-semibold py-1 border-b-2 border-amber-300 transition-colors'
                : 'text-stone-300 hover:text-white font-medium py-1 border-b-2 border-transparent hover:border-amber-300/60 transition-colors';
        }
        return isActive(href)
            ? 'text-emerald-950 font-semibold py-1 border-b-2 border-emerald-800 transition-colors'
            : 'text-stone-600 hover:text-emerald-900 font-medium py-1 border-b-2 border-transparent hover:border-emerald-800/40 transition-colors';
    };

    const mobileLinkClass = (href) =>
        `block px-3 py-2 rounded-lg font-medium transition-colors ${
            isActive(href)
                ? 'bg-emerald-50 text-emerald-900'
                : 'text-stone-600 hover:text-emerald-900 hover:bg-stone-50'
        }`;

    return (
        <header className={isDark ? 'absolute inset-x-0 top-0 z-40' : 'sticky top-0 z-40 border-b border-stone-200/60 bg-alabaster/80 backdrop-blur-md'}>
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-3">
                    <div className={isDark ? 'bg-emerald-900/70 text-amber-300 p-2 rounded-xl shadow-sm ring-1 ring-white/10 backdrop-blur-sm' : 'bg-emerald-900 text-amber-300 p-2 rounded-xl shadow-sm ring-1 ring-emerald-950/10'}>
                        <Logo />
                    </div>
                    <span className={`block text-lg sm:text-xl font-bold tracking-tight leading-none ${isDark ? 'text-white' : 'text-stone-900'}`}>
                        McLaren Foundation
                    </span>
                </Link>

                {/* Desktop navigation */}
                <nav className="hidden md:flex items-center space-x-8">
                    {NAV_LINKS.map((link) => (
                        <Link key={link.href} href={link.href} className={desktopLinkClass(link.href)}>
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Desktop actions */}
                <div className="hidden md:flex items-center space-x-4">
                    {user ? (
                        <Link
                            href={route('dashboard')}
                            className="bg-emerald-900 text-white px-5 py-2.5 rounded-lg hover:bg-emerald-800 shadow-sm hover:shadow transition-all font-medium text-sm"
                        >
                            Dashboard
                        </Link>
                    ) : (
                        <Link
                            href="#"
                            className="bg-amber-600 text-white px-5 py-2.5 rounded-lg hover:bg-amber-500 shadow-sm hover:shadow transition-all font-medium text-sm"
                        >
                            Donate
                        </Link>
                    )}
                </div>

                {/* Mobile menu button */}
                <button
                    type="button"
                    className={isDark ? 'md:hidden bg-white/10 text-white p-2.5 rounded-lg backdrop-blur-sm' : 'md:hidden bg-emerald-900 text-white p-2.5 rounded-lg shadow-sm'}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-menu"
                >
                    {mobileMenuOpen ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div id="mobile-menu" className="md:hidden mt-4 px-6 pb-4">
                    <div className="bg-white rounded-2xl shadow-lg border border-stone-200 overflow-hidden">
                        <div className="p-3 space-y-1">
                            {NAV_LINKS.map((link) => (
                                <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass(link.href)}>
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                        <div className="p-3 pt-0 border-t border-stone-200">
                            {user ? (
                                <Link
                                    href={route('dashboard')}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block w-full bg-emerald-900 text-white px-4 py-3 rounded-lg hover:bg-emerald-800 transition-all shadow-sm text-center font-medium"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <Link
                                    href="#"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block w-full bg-amber-600 text-white px-4 py-3 rounded-lg hover:bg-amber-500 transition-all shadow-sm text-center font-medium"
                                >
                                    Donate
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
