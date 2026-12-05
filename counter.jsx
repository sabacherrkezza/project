import React, { useState } from 'react';

const DEFAULT_LINKS = [
    { label: 'მთავარი', href: '#home' },
    { label: 'ავტომობილები', href: '#cars' },
    { label: 'ჩვენ შესახებ', href: '#about' },
];

/**
 * Navbar - რესპონსიული ნავიგაციის ზოლი ლოგოთი და მენიუს ლინკებით.
 * დესკტოპზე აჩვენებს ჰორიზონტალურ მენიუს, მობილურზე კი ჰამბურგერ ღილაკით მართავს ჩამოსაშლელ მენიუს.
 */
export default function Navbar({
    logoText = 'Auto',
    logoAccent = 'Zone',
    links = DEFAULT_LINKS,
    activeHref = '#home',
    onLinkClick,
}) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLinkClick = (href) => {
        setIsMenuOpen(false);
        if (onLinkClick) {
            onLinkClick(href);
        }
    };

    const renderNavLinks = (isMobile = false) =>
        links.map((link) => {
            const isActive = activeHref === link.href;
            const layoutClasses = isMobile
                ? 'block px-3 py-2 rounded-lg text-base'
                : 'px-2 py-1 rounded-md text-sm';
            const stateClasses = isActive
                ? 'text-blue-400 bg-slate-800/70'
                : 'text-slate-200 hover:text-white hover:bg-slate-800/50';

            return (
                <a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={`font-medium transition-colors duration-200 ${layoutClasses} ${stateClasses}`}
                >
                    {link.label}
                </a>
            );
        });

    return (
        <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* ლოგო */}
                    <a
                        href="#home"
                        onClick={() => handleLinkClick('#home')}
                        className="text-2xl font-extrabold tracking-tight flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                    >
                        <span>{logoText}</span>
                        {logoAccent && <span className="text-blue-500">{logoAccent}</span>}
                    </a>

                    {/* დესკტოპ მენიუ */}
                    <nav aria-label="მთავარი ნავიგაცია" className="hidden md:flex items-center gap-6">
                        {renderNavLinks(false)}
                    </nav>

                    {/* მობილური მენიუს გადამრთველი ღილაკი */}
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        aria-label={isMenuOpen ? 'მენიუს დახურვა' : 'მენიუს გახსნა'}
                        aria-expanded={isMenuOpen}
                        className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition"
                    >
                        {isMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* მობილური ჩამოსაშლელი მენიუ */}
            {isMenuOpen && (
                <nav
                    aria-label="მობილური ნავიგაცია"
                    className="md:hidden border-t border-slate-800 bg-slate-900 px-4 py-3 space-y-1"
                >
                    {renderNavLinks(true)}
                </nav>
            )}
        </header>
    );
}