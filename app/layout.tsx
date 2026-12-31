
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Erbil International Airport | Official Website",
    template: "%s | Erbil International Airport",
  },

  description:
    "Discover Erbil International Airport. Find flight information, destinations, airport services, and travel information for your journey.",

  keywords: [
    "Erbil International Airport",
    "Erbil Airport",
    "Flights from Erbil",
    "Airport Services",
    "Travel Information",
    "Kurdistan Airport",
  ],

  authors: [{ name: "Erbil International Airport" }],

  applicationName: "Erbil International Airport",

  openGraph: {
    title: "Erbil International Airport",
    description:
      "Explore flights, destinations, and services at Erbil International Airport.",
    siteName: "Erbil International Airport",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
