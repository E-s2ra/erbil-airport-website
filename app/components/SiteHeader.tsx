
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const BASE_PATH = "/erbil-airport-website";

const links = [
    { name: "Home", href: "/" },
    { name: "Flights", href: "/flights/" },
    { name: "Destinations", href: "/destinations/" },
    { name: "Services", href: "/services/" },
    { name: "About", href: "/about/" },
    { name: "Contact", href: "/contact/" },
];

export default function SiteHeader() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    // Normalize the current path for active navigation styling.
    const currentPath = pathname
        .replace(BASE_PATH, "")
        .replace(/\/+$/, "") || "/";

    return (
        <header className="sticky top-0 z-50 flex flex-col gap-5 bg-slate-950 px-6 py-5 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between sm:px-8">

            {/* Logo */}
            <div className="flex items-center justify-between">
                <Link
                    href="/"
                    className="block"
                    onClick={() => setMenuOpen(false)}
                >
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
                    aria-controls="main-navigation"
                >
                    {menuOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* Navigation */}
            <nav
                id="main-navigation"
                className={`${
                    menuOpen ? "flex" : "hidden"
                } w-full flex-col gap-5 sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-8`}
            >
                {links.map((link) => {
                    const linkPath =
                        link.href.replace(/\/+$/, "") || "/";

                    const isActive = currentPath === linkPath;

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            aria-current={isActive ? "page" : undefined}
                            className={`text-sm transition-colors ${
                                isActive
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
