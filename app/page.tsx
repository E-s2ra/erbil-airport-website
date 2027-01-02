
import Link from "next/link";
import {
  PlaneTakeoff,
  PlaneLanding,
  ParkingCircle,
  Utensils,
  Luggage,
} from "lucide-react";

import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

export default function Home() {
  return (
    <main>
      <SiteHeader />

      {/* Hero Section */}
      <section
        className="relative flex min-h-[550px] items-center overflow-hidden bg-cover bg-center px-6 py-28 text-white sm:min-h-[650px]"
        style={{
          backgroundImage: `
            linear-gradient(
              to right,
              rgba(2, 6, 23, 0.95),
              rgba(2, 6, 23, 0.65),
              rgba(2, 6, 23, 0.25)
            ),
            url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=85')
          `,
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            Welcome to Kurdistan
          </p>

          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Your Journey
            <span className="block text-amber-400">
              Begins in Erbil.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
            Experience comfort, convenience and world-class hospitality
            at Erbil International Airport.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/flights"
              className="rounded-lg bg-amber-400 px-7 py-3 font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              Explore Flights
            </Link>

            <Link
              href="/services"
              className="rounded-lg border border-white/40 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Flight Information */}
      <section className="bg-slate-100 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
              Travel Information
            </p>

            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Flight Information
            </h2>

            <p className="mt-3 text-slate-600">
              Find the information you need for your journey.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Departures Card */}
            <div className="rounded-2xl bg-white p-8 shadow-sm transition hover:shadow-lg">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <PlaneTakeoff size={32} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Departures
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Check departure information and prepare for your upcoming flight.
              </p>

              <Link
                href="/flights"
                className="mt-7 inline-block font-semibold text-amber-600 transition hover:text-amber-700"
              >
                View Departures →
              </Link>
            </div>

            {/* Arrivals Card */}
            <div className="rounded-2xl bg-white p-8 shadow-sm transition hover:shadow-lg">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <PlaneLanding size={32} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Arrivals
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Find arrival information and check the status of incoming flights.
              </p>

              <Link
                href="/flights"
                className="mt-7 inline-block font-semibold text-blue-600 transition hover:text-blue-700"
              >
                View Arrivals →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Airport Services */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
              Comfort & Convenience
            </p>

            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Airport Services
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Everything you need for a comfortable and enjoyable airport experience.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {/* Parking */}
            <div className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 text-amber-600">
                <ParkingCircle size={36} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Parking
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Convenient parking options for passengers and visitors.
              </p>

              <Link
                href="/services"
                className="mt-6 inline-block font-semibold text-amber-600"
              >
                Learn More →
              </Link>
            </div>

            {/* Restaurants */}
            <div className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 text-amber-600">
                <Utensils size={36} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Restaurants & Cafes
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Enjoy a variety of food, drinks and refreshments.
              </p>

              <Link
                href="/services"
                className="mt-6 inline-block font-semibold text-amber-600"
              >
                Learn More →
              </Link>
            </div>

            {/* Passenger Assistance */}
            <div className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 text-amber-600">
                <Luggage size={36} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Passenger Assistance
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Helpful support to make your airport journey easier.
              </p>

              <Link
                href="/services"
                className="mt-6 inline-block font-semibold text-amber-600"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
