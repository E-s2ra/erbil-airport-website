import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import type { Metadata } from "next";
export const metadata: Metadata = {
    title: "Contact Us",
    description:
        "Contact Erbil International Airport for airport information, passenger assistance and general enquiries.",
};
export default function ContactPage() {
    return (
        <main className="min-h-screen bg-slate-100">

            <SiteHeader />

            {/* Hero */}
            <section className="bg-slate-950 px-6 py-20 text-center text-white">
                <p className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-400">
                    Get in Touch
                </p>

                <h1 className="text-4xl font-bold sm:text-5xl">
                    Contact Us
                </h1>

                <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
                    Have a question? We are here to help you.
                </p>
            </section>

            {/* Contact Content */}
            <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2">

                {/* Contact Information */}
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                        Get in Touch
                    </h2>

                    <p className="mt-4 leading-7 text-slate-600">
                        For airport information and assistance, please use
                        the official airport communication channels.
                    </p>

                    <div className="mt-8 space-y-6">

                        <div className="flex gap-4">
                            <span className="text-2xl">📍</span>
                            <div>
                                <h3 className="font-bold text-slate-900">Location</h3>
                                <p className="mt-1 text-slate-600">
                                    Erbil, Kurdistan Region, Iraq
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <span className="text-2xl">✈️</span>
                            <div>
                                <h3 className="font-bold text-slate-900">Airport</h3>
                                <p className="mt-1 text-slate-600">
                                    Erbil International Airport
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Contact Form */}
                <div className="rounded-2xl bg-white p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900">
                        Send Us a Message
                    </h2>

                    <form className="mt-8 space-y-5">

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Your Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your name"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Subject
                            </label>

                            <input
                                type="text"
                                placeholder="Message subject"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Message
                            </label>

                            <textarea
                                rows={5}
                                placeholder="Write your message..."
                                className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500"
                            />
                        </div>

                        <button
                            type="button"
                            className="w-full rounded-lg bg-amber-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-amber-300"
                        >
                            Send Message
                        </button>

                    </form>
                </div>

            </section>

            {/* Footer */}
            <SiteFooter />

        </main>
    );
}
