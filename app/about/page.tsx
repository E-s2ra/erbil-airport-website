
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { Handshake, ShieldCheck, Globe2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us",
    description:
        "Learn about Erbil International Airport, its role in connecting Kurdistan with the world, and its commitment to hospitality, safety and connectivity.",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">

            {/* Header */}
            <SiteHeader />

            {/* Hero */}
            <section className="bg-slate-950 px-6 py-24 text-center text-white">
                <p className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-400">
                    Discover Erbil Airport
                </p>

                <h1 className="text-4xl font-bold sm:text-5xl">
                    About Our Airport
                </h1>

                <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
                    Connecting Erbil with the world and welcoming travelers
                    to the heart of Kurdistan.
                </p>
            </section>

            {/* About Content */}
            <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">

                <div>
                    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
                        Welcome to Erbil
                    </p>

                    <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                        Your Gateway to Kurdistan
                    </h2>

                    <p className="mt-6 leading-8 text-slate-600">
                        Erbil International Airport serves as an important
                        connection between Kurdistan Region and destinations
                        around the world.
                    </p>

                    <p className="mt-4 leading-8 text-slate-600">
                        Our goal is to provide passengers with a comfortable,
                        convenient and welcoming travel experience.
                    </p>
                </div>

                <div className="overflow-hidden rounded-2xl">
                    <img
                        src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85"
                        alt="Airplane in the sky"
                        className="h-80 w-full object-cover"
                    />
                </div>

            </section>

            {/* Our Values */}
            <section className="bg-slate-100 px-6 py-20">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-12 text-center">
                        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
                            What Matters to Us
                        </p>

                        <h2 className="text-3xl font-bold text-slate-900">
                            Our Values
                        </h2>
                    </div>

                    <div className="grid gap-7 md:grid-cols-3">

                        <div className="rounded-2xl bg-white p-8">
                            <div className="mb-5 text-amber-600">
                                <Handshake size={38} strokeWidth={1.7} aria-hidden="true" />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900">
                                Hospitality
                            </h3>

                            <p className="mt-3 leading-7 text-slate-600">
                                Creating a welcoming experience for every traveler.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white p-8">
                            <div className="mb-5 text-amber-600">
                                <ShieldCheck size={38} strokeWidth={1.7} aria-hidden="true" />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900">
                                Safety
                            </h3>

                            <p className="mt-3 leading-7 text-slate-600">
                                Making passenger safety an important priority.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white p-8">
                            <div className="mb-5 text-amber-600">
                                <Globe2 size={38} strokeWidth={1.7} aria-hidden="true" />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900">
                                Connectivity
                            </h3>

                            <p className="mt-3 leading-7 text-slate-600">
                                Connecting people and destinations around the world.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Footer */}
            <SiteFooter />

        </main>
    );
}
