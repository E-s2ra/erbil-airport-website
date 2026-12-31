export default function SiteFooter() {
    return (
        <footer className="bg-slate-950 px-6 py-10 text-white sm:px-8">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

                {/* Logo */}
                <div>
                    <h2 className="text-xl font-bold tracking-wide">
                        ERBIL AIRPORT
                    </h2>

                    <p className="mt-2 text-xs tracking-widest text-slate-400">
                        INTERNATIONAL AIRPORT
                    </p>
                </div>

                {/* Copyright */}
                <p className="text-sm text-slate-400">
                    © 2026 Erbil Airport. All rights reserved.
                </p>

            </div>
        </footer>
    );
}