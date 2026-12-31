import type { Metadata } from "next";
import FlightsContent from "./FlightsContent";

export const metadata: Metadata = {
    title: "Flight Information",
    description:
        "Find departure and arrival flight information at Erbil International Airport. Search flights by airline, destination or flight number.",
};

export default function FlightsPage() {
    return <FlightsContent />;
}