
import Link from "next/link";
import { Plane, ArrowUpRight } from "lucide-react";

const footerLinks = [
    { name: "Home", href: "/" },
    { name: "Flights", href: "/flights/" },
    { name: "Destinations", href: "/destinations/" },
    { name: "Services", href: "/services/" },
    { name: "About Us", href: "/about/" },
    { name: "Contact", href: "/contact/" },
];

export default function SiteFooter() {
    return (
        <footer className="bg-slate-950 text-white">

            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-16">

                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">

                    {/* Brand */}
                    <div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-3"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
                                <Plane size={25} strokeWidth={1.8} />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold tracking-wide">
                                    ERBIL AIRPORT
                                </h2>

                                <p className="mt-1 text-[10px] tracking-[0.2em] text-slate-400">
                                    INTERNATIONAL AIRPORT
                                </p>
                            </div>
                        </Link>

                        <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
                            Connecting Erbil with the world through
                            comfortable journeys and convenient airport
                            services.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
                            Quick Links
                        </h3>

                        <ul className="grid grid-cols-2 gap-x-6 gap-y-4">
                            {footerLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-amber-400"
                                    >
                                        <span>{link.name}</span>
                                        <ArrowUpRight
                                            size={14}
                                            className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Airport Information */}
                    <div>
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
                            Travel With Us
                        </h3>

                        <p className="max-w-sm text-sm leading-7 text-slate-400">
                            Plan your journey, explore destinations and
                            find useful information for a smooth airport
                            experience.
                        </p>

                        <Link
                            href="/flights/"
                            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
                        >
                            Explore Flights
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>

                </div>

                {/* Divider */}
                <div className="my-10 border-t border-white/10" />

                {/* Bottom Footer */}
                <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

                    <p className="text-xs text-slate-500">
                        © {new Date().getFullYear()} Erbil International Airport.
                        All rights reserved.
                    </p>

                    <p className="text-xs tracking-wide text-slate-500">
                        ERBIL · KURDISTAN REGION · IRAQ
                    </p>

                </div>
            </div>
        </footer>
    );
}
