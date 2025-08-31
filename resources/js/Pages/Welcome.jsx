import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="McLaren Foundation - Transforming Lives in Sub-Saharan Africa" />
            <div className="bg-stone-50 text-amber-900 selection:bg-amber-200 selection:text-amber-900">
                <div className="relative min-h-screen">
                    <div className="relative w-full">
                                                {/* Header */}
                        <header className="absolute top-0 left-0 right-0 z-50 py-6">
                            <div className="max-w-7xl mx-auto px-6">
                                <div className="flex items-center justify-between">
                                    {/* Logo */}
                                    <div className="flex items-center space-x-3">
                                        <div className="bg-amber-800 p-2 rounded-full">
                                            <svg className="w-8 h-8 text-stone-50" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z"/>
                                                <path d="M12 22L10.91 15.74L2 15L10.91 14.26L12 8L13.09 14.26L22 15L13.09 15.74L12 22Z"/>
                                            </svg>
                                        </div>
                                        <div>
                                            <h1 className="text-2xl font-bold text-amber-900">McLaren Foundation</h1>
                                            <p className="text-sm text-amber-700">Empowering Sub-Saharan Africa</p>
                                        </div>
                                    </div>

                                    {/* Desktop Navigation Menu */}
                                    <nav className="hidden md:flex items-center space-x-8">
                                        <a href="#" className="text-amber-800 hover:text-[#064e3b] font-medium transition duration-200 border-b-2 border-[#064e3b]">
                                            Home
                                        </a>
                                        <a href="#" className="text-amber-800 hover:text-[#064e3b] font-medium transition duration-200 hover:border-b-2 hover:border-[#064e3b] pb-1">
                                            Our Story
                                        </a>
                                        <a href="#" className="text-amber-800 hover:text-[#064e3b] font-medium transition duration-200 hover:border-b-2 hover:border-[#064e3b] pb-1">
                                            Gallery
                                        </a>
                                    </nav>

                                    {/* Desktop Auth Links */}
                                    <div className="hidden md:flex items-center space-x-4">
                                        {auth.user ? (
                                            <Link
                                                href={route('dashboard')}
                                                className="bg-amber-800 text-stone-50 px-4 py-2 rounded-md hover:bg-amber-700 transition duration-200 shadow-md"
                                            >
                                                Dashboard
                                            </Link>
                                        ) : (
                                            <>
                                                <Link
                                                    href={route('login')}
                                                    className="text-amber-800 hover:text-amber-900 px-3 py-2 rounded-md transition duration-200 font-medium"
                                                >
                                                    Log in
                                                </Link>
                                                <Link
                                                    href={route('register')}
                                                    className="bg-amber-800 text-stone-50 px-4 py-2 rounded-md hover:bg-amber-700 transition duration-200 shadow-md font-medium"
                                                >
                                                    Register
                                                </Link>
                                            </>
                                        )}
                                    </div>

                                    {/* Mobile Menu Button */}
                                    <button className="md:hidden bg-amber-800 text-stone-50 p-2 rounded-md" onClick={() => document.getElementById('mobile-menu').classList.toggle('hidden')}>
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                                        </svg>
                                    </button>
                                </div>

                                {/* Mobile Menu */}
                                <div id="mobile-menu" className="hidden md:hidden mt-6 bg-white rounded-lg shadow-lg border border-stone-200">
                                    <div className="px-6 py-4 space-y-4">
                                        {/* Mobile Navigation */}
                                        <div className="space-y-3">
                                            <a href="#" className="block text-amber-800 hover:text-[#064e3b] font-medium transition duration-200 pb-2 border-b-2 border-[#064e3b]">
                                                Home
                                            </a>
                                            <a href="#" className="block text-amber-800 hover:text-[#064e3b] font-medium transition duration-200 pb-2 hover:border-b-2 hover:border-[#064e3b]">
                                                Our Story
                                            </a>
                                            <a href="#" className="block text-amber-800 hover:text-[#064e3b] font-medium transition duration-200 pb-2 hover:border-b-2 hover:border-[#064e3b]">
                                                Gallery
                                            </a>
                                        </div>
                                        
                                        {/* Mobile Auth Links */}
                                        <div className="pt-4 border-t border-stone-200 space-y-3">
                                            {auth.user ? (
                                                <Link
                                                    href={route('dashboard')}
                                                    className="block w-full bg-amber-800 text-stone-50 px-4 py-3 rounded-md hover:bg-amber-700 transition duration-200 shadow-md text-center font-medium"
                                                >
                                                    Dashboard
                                                </Link>
                                            ) : (
                                                <>
                                                    <Link
                                                        href={route('login')}
                                                        className="block w-full text-amber-800 hover:text-amber-900 px-4 py-3 rounded-md transition duration-200 font-medium text-center border border-amber-800 hover:bg-amber-50"
                                                    >
                                                        Log in
                                                    </Link>
                                                    <Link
                                                        href={route('register')}
                                                        className="block w-full bg-amber-800 text-stone-50 px-4 py-3 rounded-md hover:bg-amber-700 transition duration-200 shadow-md font-medium text-center"
                                                    >
                                                        Register
                                                    </Link>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </header>

                        {/* Hero Section */}
                        <section className="relative pt-32 pb-20 overflow-hidden">
                            <div className="max-w-7xl mx-auto px-6">
                                <div className="grid lg:grid-cols-2 gap-12 items-center">
                                    <div className="text-center lg:text-left">
                                        <h2 className="text-5xl lg:text-6xl font-bold text-amber-900 mb-6 leading-tight">
                                            Transforming Lives<br />
                                            <span className="text-[#064e3b]">Across Africa</span>
                                        </h2>
                                        <p className="text-xl text-amber-800 mb-8 leading-relaxed">
                                            The McLaren Foundation is dedicated to empowering communities in <span className="font-semibold text-[#064e3b]">Sub-Saharan Africa</span> through sustainable philanthropy, education, and healthcare initiatives.
                                        </p>
                                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                            <button className="bg-amber-800 text-stone-50 px-8 py-4 rounded-lg hover:bg-amber-700 transition duration-300 font-semibold text-lg shadow-lg">
                                                Learn Our Mission
                                            </button>
                                            <button className="border-2 border-[#064e3b] text-[#064e3b] px-8 py-4 rounded-lg hover:bg-[#064e3b] hover:text-stone-50 transition duration-300 font-semibold text-lg">
                                                Make a Difference
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex justify-center">
                                        <div className="relative">
                                            <div className="w-96 h-96 bg-gradient-to-br from-amber-200 to-stone-300 rounded-3xl shadow-2xl p-8 flex items-center justify-center">
                                                {/* Africa Map Placeholder */}
                                                <div className="text-center">
                                                    <svg className="w-64 h-64 text-amber-800 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.9 1 3 1.9 3 3V21C3 22.1 3.9 23 5 23H19C20.1 23 21 22.1 21 21V9H21ZM19 21H5V3H13V9H19V21Z"/>
                                                </svg>
                                                    <p className="text-amber-700 text-lg font-medium">Interactive Map of Africa</p>
                                                    <p className="text-amber-600 text-sm mt-2">Coming Soon</p>
                                            </div>
                                            </div>
                                            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-600 rounded-full opacity-20"></div>
                                            <div className="absolute -top-8 -left-8 w-16 h-16 bg-amber-400 rounded-full opacity-30"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Our Impact Section */}
                        <section className="py-20 bg-stone-100">
                            <div className="max-w-7xl mx-auto px-6">
                                <div className="text-center mb-16">
                                    <h3 className="text-4xl font-bold text-amber-900 mb-4">Our Impact</h3>
                                    <p className="text-xl text-amber-700 max-w-3xl mx-auto">
                                        Through strategic partnerships and community-led initiatives, we're making a lasting difference across Sub-Saharan Africa
                                    </p>
                                </div>
                                <div className="grid md:grid-cols-3 gap-8">
                                    <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition duration-300 border-t-4 border-[#064e3b]">
                                        <div className="w-16 h-16 bg-[#064e3b] rounded-full flex items-center justify-center mb-6 mx-auto">
                                            <svg className="w-8 h-8 text-stone-50" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12,3L1,9L12,15L21,10.09V17H23V9M5,13.18V17.18L12,21L19,17.18V13.18L12,17L5,13.18Z" />
                                        </svg>
                                        </div>
                                        <h4 className="text-2xl font-bold text-[#064e3b] mb-4 text-center">Education</h4>
                                        <p className="text-amber-700 text-center leading-relaxed">
                                            Building schools and providing educational resources to empower the next generation with knowledge and skills for a brighter future.
                                        </p>
                                    </div>
                                    <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition duration-300 border-t-4 border-[#064e3b]">
                                        <div className="w-16 h-16 bg-[#064e3b] rounded-full flex items-center justify-center mb-6 mx-auto">
                                            <svg className="w-8 h-8 text-stone-50" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M19.5,8A2.5,2.5 0 0,1 17,5.5A2.5,2.5 0 0,1 19.5,3A2.5,2.5 0 0,1 22,5.5A2.5,2.5 0 0,1 19.5,8M12.5,8A2.5,2.5 0 0,1 10,5.5A2.5,2.5 0 0,1 12.5,3A2.5,2.5 0 0,1 15,5.5A2.5,2.5 0 0,1 12.5,8M7,9V21H9V16H13V21H15V9H7M1,9V21H3V16H7V21H9V9H1Z" />
                                            </svg>
                                        </div>
                                        <h4 className="text-2xl font-bold text-[#064e3b] mb-4 text-center">Healthcare</h4>
                                        <p className="text-amber-700 text-center leading-relaxed">
                                            Establishing medical facilities and providing essential healthcare services to improve the well-being of communities across the region.
                                        </p>
                                    </div>
                                    <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition duration-300 border-t-4 border-[#064e3b]">
                                        <div className="w-16 h-16 bg-[#064e3b] rounded-full flex items-center justify-center mb-6 mx-auto">
                                            <svg className="w-8 h-8 text-stone-50" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M17,12C17,10.89 16.1,10 15,10H13V8A1,1 0 0,0 12,7H8A1,1 0 0,0 7,8V10H5C3.89,10 3,10.89 3,12V17A1,1 0 0,0 4,18H20A1,1 0 0,0 21,17V12C21,10.89 20.1,10 19,10H17Z" />
                                        </svg>
                                    </div>
                                        <h4 className="text-2xl font-bold text-[#064e3b] mb-4 text-center">Economic Development</h4>
                                        <p className="text-amber-700 text-center leading-relaxed">
                                            Supporting local entrepreneurs and sustainable business initiatives that create jobs and foster economic growth in communities.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Statistics Section */}
                        <section className="py-20 bg-amber-800 text-stone-50">
                            <div className="max-w-7xl mx-auto px-6">
                                <div className="text-center mb-16">
                                    <h3 className="text-4xl font-bold mb-4">Making a Difference Together</h3>
                                    <p className="text-xl text-stone-200 max-w-3xl mx-auto">
                                        Our commitment to Sub-Saharan Africa is measured not just in resources invested, but in lives transformed
                                    </p>
                                </div>
                                <div className="grid md:grid-cols-4 gap-8">
                                    <div className="text-center">
                                        <div className="text-5xl font-bold text-amber-200 mb-2">150+</div>
                                        <div className="text-lg text-stone-200">Communities Served</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-5xl font-bold text-amber-200 mb-2">50,000+</div>
                                        <div className="text-lg text-stone-200">Lives Impacted</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-5xl font-bold text-amber-200 mb-2">25</div>
                                        <div className="text-lg text-stone-200">Countries Reached</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-5xl font-bold text-amber-200 mb-2">$2M+</div>
                                        <div className="text-lg text-stone-200">Funds Distributed</div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Call to Action Section */}
                        <section className="py-20">
                            <div className="max-w-4xl mx-auto px-6 text-center">
                                <h3 className="text-4xl font-bold text-amber-900 mb-6">Join Our Mission</h3>
                                <p className="text-xl text-amber-700 mb-10 leading-relaxed">
                                    Every contribution, no matter the size, helps us create lasting change in Sub-Saharan Africa. 
                                    Together, we can build stronger communities, healthier families, and brighter futures.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                                    <button className="bg-amber-800 text-stone-50 px-10 py-4 rounded-lg hover:bg-amber-700 transition duration-300 font-semibold text-lg shadow-lg transform hover:scale-105">
                                        Donate Now
                                    </button>
                                    <button className="border-2 border-[#064e3b] text-[#064e3b] px-10 py-4 rounded-lg hover:bg-[#064e3b] hover:text-stone-50 transition duration-300 font-semibold text-lg transform hover:scale-105">
                                        Volunteer
                                    </button>
                                    <button className="text-amber-800 hover:text-amber-900 px-10 py-4 rounded-lg transition duration-300 font-semibold text-lg border-2 border-transparent hover:border-amber-200">
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        </section>
                        
                        {/* Footer */}
                        <footer className="bg-amber-900 text-stone-50 py-16">
                            <div className="max-w-7xl mx-auto px-6">
                                <div className="grid md:grid-cols-4 gap-8">
                                    <div className="md:col-span-2">
                                        <div className="flex items-center space-x-3 mb-6">
                                            <div className="bg-amber-800 p-2 rounded-full">
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z"/>
                                                    <path d="M12 22L10.91 15.74L2 15L10.91 14.26L12 8L13.09 14.26L22 15L13.09 15.74L12 22Z"/>
                                                </svg>
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold">McLaren Foundation</h4>
                                                <p className="text-amber-200 text-sm">Empowering Sub-Saharan Africa</p>
                                            </div>
                                        </div>
                                        <p className="text-stone-200 leading-relaxed mb-6">
                                            Dedicated to creating sustainable change through education, healthcare, and economic development across Sub-Saharan Africa.
                                        </p>
                                    </div>
                                    <div>
                                        <h5 className="font-semibold mb-4 text-[#10b981]">Our Programs</h5>
                                        <ul className="space-y-2 text-stone-200">
                                            <li><a href="#" className="hover:text-[#10b981] transition">Education Initiative</a></li>
                                            <li><a href="#" className="hover:text-[#10b981] transition">Healthcare Access</a></li>
                                            <li><a href="#" className="hover:text-[#10b981] transition">Economic Development</a></li>
                                            <li><a href="#" className="hover:text-[#10b981] transition">Community Partnerships</a></li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h5 className="font-semibold mb-4 text-[#10b981]">Get Involved</h5>
                                        <ul className="space-y-2 text-stone-200">
                                            <li><a href="#" className="hover:text-amber-200 transition">Donate</a></li>
                                            <li><a href="#" className="hover:text-amber-200 transition">Volunteer</a></li>
                                            <li><a href="#" className="hover:text-amber-200 transition">Partner with Us</a></li>
                                            <li><a href="#" className="hover:text-amber-200 transition">Newsletter</a></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="border-t border-amber-700 mt-12 pt-8 text-center">
                                    <p className="text-stone-300">
                                        © 2024 McLaren Foundation. All rights reserved. Making a difference in Sub-Saharan Africa.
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