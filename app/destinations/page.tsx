import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import type { Metadata } from "next";
export const metadata: Metadata = {
    title: "Destinations",
    description:
        "Explore destinations available from Erbil International Airport. Discover cities including Istanbul, Dubai, London, Doha, Paris and Amman.",
};

const destinations = [
    {
        city: "Istanbul",
        country: "Turkey",
        code: "IST",
        image:
            "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=85",
    },
    {
        city: "Dubai",
        country: "United Arab Emirates",
        code: "DXB",
        image:
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",
    },
    {
        city: "London",
        country: "United Kingdom",
        code: "LHR",
        image:
            "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85",
    },
    {
        city: "Doha",
        country: "Qatar",
        code: "DOH",
        image:
            "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=900&q=85",
    },
    {
        city: "Paris",
        country: "France",
        code: "CDG",
        image:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85",
    },
    {
        city: "Amman",
        country: "Jordan",
        code: "AMM",
        image:
            "https://images.unsplash.com/photo-1548786817-dd6e853d2a5a?auto=format&fit=crop&w=900&q=85",
    },
];

export default function DestinationsPage() {
    return (
        <main className="min-h-screen bg-slate-100">
            {/* Header */}
            <SiteHeader />

            {/* Introduction */}
            <section className="bg-slate-950 px-6 py-20 text-center text-white">
                <p className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-400">
                    Explore the World
                </p>

                <h1 className="text-4xl font-bold sm:text-5xl">
                    Our Destinations
                </h1>

                <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
                    Discover cities and destinations for your next journey from Erbil.
                </p>
            </section>

            {/* Destination Cards */}
            <section className="mx-auto max-w-7xl px-6 py-16">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

                    {destinations.map((destination) => (
                        <div
                            key={destination.code}
                            className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                        >
                            <div className="h-56 overflow-hidden">
                                <img
                                    src={destination.image}
                                    alt={destination.city}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                />
                            </div>

                            <div className="p-6">
                                <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
                                    {destination.country}
                                </p>

                                <div className="mt-2 flex items-center justify-between">
                                    <h2 className="text-2xl font-bold text-slate-900">
                                        {destination.city}
                                    </h2>

                                    <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-bold text-slate-700">
                                        {destination.code}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>

                <p className="mt-10 text-center text-xs text-slate-500">
                    Destinations shown are illustrative and do not represent a verified live flight schedule.
                </p>
            </section>
            <SiteFooter />
        </main>
    );
}
