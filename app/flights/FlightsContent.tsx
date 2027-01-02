
"use client";

import { useState } from "react";
import { SearchX } from "lucide-react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const flights = [
    {
        id: 1,
        airline: "Qatar Airways",
        flightNumber: "QR 451",
        destination: "Doha",
        code: "DOH",
        time: "08:30 AM",
        status: "On Time",
        type: "Departure",
    },
    {
        id: 2,
        airline: "Turkish Airlines",
        flightNumber: "TK 315",
        destination: "Istanbul",
        code: "IST",
        time: "10:15 AM",
        status: "Boarding",
        type: "Departure",
    },
    {
        id: 3,
        airline: "FlyDubai",
        flightNumber: "FZ 204",
        destination: "Dubai",
        code: "DXB",
        time: "01:45 PM",
        status: "On Time",
        type: "Departure",
    },
    {
        id: 4,
        airline: "Qatar Airways",
        flightNumber: "QR 450",
        destination: "Doha",
        code: "DOH",
        time: "09:20 AM",
        status: "Landed",
        type: "Arrival",
    },
    {
        id: 5,
        airline: "Turkish Airlines",
        flightNumber: "TK 314",
        destination: "Istanbul",
        code: "IST",
        time: "12:00 PM",
        status: "On Time",
        type: "Arrival",
    },
    {
        id: 6,
        airline: "FlyDubai",
        flightNumber: "FZ 203",
        destination: "Dubai",
        code: "DXB",
        time: "04:30 PM",
        status: "Delayed",
        type: "Arrival",
    },
];

export default function FlightsPage() {
    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredFlights = flights.filter((flight) => {
        const matchesSearch =
            flight.destination.toLowerCase().includes(search.toLowerCase()) ||
            flight.airline.toLowerCase().includes(search.toLowerCase()) ||
            flight.flightNumber.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            activeFilter === "All" || flight.type === activeFilter;

        return matchesSearch && matchesFilter;
    });

    return (
        <main className="min-h-screen bg-slate-100">

            <SiteHeader />

            {/* Page Introduction */}
            <section className="bg-slate-950 px-6 py-20 text-center text-white">
                <p className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-400">
                    Travel Information
                </p>

                <h1 className="text-4xl font-bold sm:text-5xl">
                    Flight Information
                </h1>

                <p className="mx-auto mt-5 max-w-xl text-slate-300">
                    Find departure and arrival information for your journey.
                </p>
            </section>

            {/* Flight Search */}
            <section className="mx-auto max-w-7xl px-6 py-16">

                <div className="mb-10 rounded-2xl bg-white p-6 shadow-sm sm:p-8">

                    <h2 className="text-2xl font-bold text-slate-900">
                        Find Your Flight
                    </h2>

                    <p className="mt-2 text-slate-500">
                        Search by destination, airline or flight number.
                    </p>

                    {/* Search Input */}
                    <div className="mt-6">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search flights..."
                            className="w-full rounded-xl border border-slate-300 px-5 py-4 text-slate-900 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                        />
                    </div>

                    {/* Filters */}
                    <div className="mt-6 flex flex-wrap gap-3">

                        {["All", "Departure", "Arrival"].map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`rounded-full px-6 py-3 text-sm font-semibold transition ${activeFilter === filter
                                    ? "bg-amber-400 text-slate-950"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                            >
                                {filter === "All"
                                    ? "All Flights"
                                    : filter === "Departure"
                                        ? "Departures"
                                        : "Arrivals"}
                            </button>
                        ))}

                    </div>

                </div>

                {/* Flight Results */}
                <div>

                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-slate-900">
                            Flight Results
                        </h2>

                        <span className="text-sm text-slate-500">
                            {filteredFlights.length} flights found
                        </span>
                    </div>

                    <div className="grid gap-5">

                        {filteredFlights.length > 0 ? (
                            filteredFlights.map((flight) => (
                                <div
                                    key={flight.id}
                                    className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md sm:flex sm:items-center sm:justify-between"
                                >

                                    <div>
                                        <p className="text-sm font-semibold text-amber-600">
                                            {flight.type}
                                        </p>

                                        <h3 className="mt-2 text-xl font-bold text-slate-900">
                                            {flight.airline}
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-500">
                                            {flight.flightNumber}
                                        </p>
                                    </div>

                                    <div className="mt-5 sm:mt-0">
                                        <p className="text-sm text-slate-500">
                                            Destination
                                        </p>

                                        <h3 className="mt-1 text-xl font-bold text-slate-900">
                                            {flight.destination} ({flight.code})
                                        </h3>
                                    </div>

                                    <div className="mt-5 sm:mt-0">
                                        <p className="text-sm text-slate-500">
                                            Time
                                        </p>

                                        <p className="mt-1 font-bold text-slate-900">
                                            {flight.time}
                                        </p>
                                    </div>

                                    <div className="mt-5 sm:mt-0">
                                        <span
                                            className={`rounded-full px-4 py-2 text-sm font-semibold ${flight.status === "Delayed"
                                                ? "bg-red-100 text-red-700"
                                                : flight.status === "Boarding"
                                                    ? "bg-amber-100 text-amber-700"
                                                    : "bg-green-100 text-green-700"
                                                }`}
                                        >
                                            {flight.status}
                                        </span>
                                    </div>

                                </div>
                            ))
                        ) : (
                            <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
                                <div className="mb-4 flex justify-center text-slate-400">
                                    <SearchX
                                        size={44}
                                        strokeWidth={1.6}
                                        aria-hidden="true"
                                    />
                                </div>

                                <h3 className="mt-4 text-xl font-bold text-slate-900">
                                    No Flights Found
                                </h3>

                                <p className="mt-2 text-slate-500">
                                    Try another destination or search term.
                                </p>

                                <button
                                    onClick={() => {
                                        setSearch("");
                                        setActiveFilter("All");
                                    }}
                                    className="mt-6 rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-950 hover:bg-amber-500"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}

                    </div>

                </div>

                <p className="mt-10 text-center text-xs text-slate-500">
                    Illustrative sample flight data only. Not real-time flight information.
                </p>

            </section>

            <SiteFooter />

        </main>
    );
}
