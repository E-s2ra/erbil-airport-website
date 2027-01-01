
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function SiteHeader() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { name: "Home", href: "/" },
        { name: "Flights", href: "/flights" },
        { name: "Destinations", href: "/destinations" },
        { name: "Services", href: "/services" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    const basePath = "/erbil-airport-website";

    const currentPath = pathname.startsWith(basePath)
        ? pathname.slice(basePath.length) || "/"
        : pathname;

    return (
        <header className="sticky top-0 z-50 flex flex-col gap-5 bg-slate-950 px-6 py-5 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between sm:px-8">

            {/* Logo */}
            <div className="flex items-center justify-between">
                <Link href="/" className="block">
                    <h1 className="text-xl font-bold tracking-wide">
                        ERBIL AIRPORT
                    </h1>

                    <p className="mt-1 text-xs tracking-widest text-slate-400">
                        INTERNATIONAL AIRPORT
                    </p>
                </Link>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="text-3xl text-white sm:hidden"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* Navigation */}
            <nav
                className={`${menuOpen ? "flex" : "hidden"
                    } w-full flex-col gap-5 sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-8`}
            >
                {links.map((link) => {
                    const isActive = currentPath === link.href;

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className={`text-sm transition-colors ${isActive
                                    ? "font-bold text-amber-400"
                                    : "text-slate-300 hover:text-amber-400"
                                }`}
                        >
                            {link.name}
                        </Link>
                    );
                })}
            </nav>

        </header>
    );
}
