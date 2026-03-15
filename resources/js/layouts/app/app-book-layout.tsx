import type { AppLayoutProps } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

const navLinks = [
    { href: "/profile",  label: "My Profile", id: "nav-profile"  },
    { href: "/mybooks",  label: "My Books",   id: "nav-books"    },
    { href: "/discover", label: "Discover",   id: "nav-discover" },
    { href: "/share",    label: "Share",      id: "nav-share"    },
];

const mobileNavLinks = [
    { tab: "profile",  label: "Profile", icon: "👤" },
    { tab: "books",    label: "Books",   icon: "📚" },
    { tab: "discover", label: "Discover",icon: "✨" },
    { tab: "share",    label: "Share",   icon: "↗️" },
];

interface Props {
    userInitial?: string;
    activeTab?: string;
    children?: ReactNode;
    onTabChange?: (tab: string) => void;
}

export default function AppHeaderLayout({children, userInitial, activeTab, onTabChange}: Props) {
    const { url } = usePage();

    return (
        <>
            <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-5 border-b border-white/5">

                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full archetype-ring flex-shrink-0 p-[2px]">
                        <div className="archetype-inner">
                            <span style={{ fontSize: 14 }}>📖</span>
                        </div>
                    </div>
                    <span className="font-display font-bold text-xl text-parch tracking-tight">BookSoul</span>
                </div>

                {/* Desktop links */}
                <div className="hidden md:flex items-center gap-8 text-sm font-body text-dusty">
                    {navLinks.map(({ href, label, id }) => (
                        <Link
                            key={id}
                            href={href}
                            id={id}
                            className={`tab-btn pb-1 ${url.startsWith(href) ? "active" : ""}`}
                        >
                            {label}
                        </Link>
                    ))}
                </div>

                {/* Right side */}
                <div className="flex items-center gap-3">
                    <div className="pulse-dot" />
                    <span className="text-xs text-dusty hidden md:block">Profile Active</span>
                    <div className="w-8 h-8 rounded-full bg-amber/20 border border-amber/40 flex items-center justify-center text-amber text-sm font-bold">
                        {userInitial}
                    </div>
                </div>

            </nav>

            {/* Page content */}
            <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pb-20">
                {children}
            </main>

            {/* Mobile bottom nav */}
            <nav
                className="fixed bottom-0 left-0 right-0 z-20 border-t border-white/5 md:hidden flex"
                style={{ background: "#0E0D0B" }}
            >
                {mobileNavLinks.map(({ tab, label, icon }) => {
                    const isActive = activeTab === tab;

                    return (
                        <button
                            key={tab}
                            id={`mnav-${tab}`}
                            onClick={() => onTabChange?.(tab)}
                            className="flex-1 py-4 flex flex-col items-center"
                        >
                            <span className={`text-lg ${isActive ? "text-amber" : "text-dusty"}`}>{icon}</span>
                            <span className={`text-xs mt-0.5 ${isActive ? "text-amber" : "text-dusty"}`}>{label}</span>
                        </button>
                    );
                })}
            </nav>

        </>
    );
}
