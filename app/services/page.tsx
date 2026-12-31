import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Airport Services",
    description:
        "Explore airport services at Erbil International Airport, including parking, restaurants, shopping, baggage assistance and Wi-Fi.",
};
const services = [
    {
        icon: "🅿️",
        title: "Parking",
        description:
            "Convenient parking facilities for passengers and airport visitors.",
    },
    {
        icon: "🍽️",
        title: "Restaurants & Cafes",
        description:
            "Enjoy delicious meals, snacks and refreshing drinks during your journey.",
    },
    {
        icon: "🛍️",
        title: "Shopping",
        description:
            "Explore shopping opportunities and find travel essentials.",
    },
    {
        icon: "🧳",
        title: "Baggage Services",
        description:
            "Information and assistance for your luggage and baggage needs.",
    },
    {
        icon: "♿",
        title: "Passenger Assistance",
        description:
            "Support and assistance for passengers who need additional help.",
    },
    {
        icon: "📶",
        title: "Wi-Fi",
        description:
            "Stay connected while waiting for your flight at the airport.",
    },
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-slate-100">

            {/* Header */}
            <SiteHeader />

            {/* Hero Section */}
            <section className="bg-slate-950 px-6 py-20 text-center text-white">
                <p className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-400">
                    Comfort & Convenience
                </p>

                <h1 className="text-4xl font-bold sm:text-5xl">
                    Airport Services
                </h1>

                <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
                    Discover the services designed to make your airport
                    experience comfortable and convenient.
                </p>
            </section>

            {/* Services */}
            <section className="mx-auto max-w-7xl px-6 py-16">
                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100 text-3xl">
                                {service.icon}
                            </div>

                            <h2 className="text-xl font-bold text-slate-900">
                                {service.title}
                            </h2>

                            <p className="mt-4 leading-7 text-slate-600">
                                {service.description}
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            {/* Information Note */}
            <section className="px-6 pb-16">
                <div className="mx-auto max-w-7xl rounded-2xl bg-amber-50 p-8">
                    <h2 className="text-xl font-bold text-slate-900">
                        Need Assistance?
                    </h2>

                    <p className="mt-3 leading-7 text-slate-600">
                        Contact our airport team for further information about
                        passenger services.
                    </p>

                    <a
                        href="/contact"
                        className="mt-5 inline-block font-semibold text-amber-700 hover:text-amber-800"
                    >
                        Contact Us →
                    </a>
                </div>
            </section>
            <SiteFooter />
        </main>
    );
}
