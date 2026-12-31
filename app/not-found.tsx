import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

export default function NotFound() {
    return (
        <main className="flex min-h-screen flex-col bg-slate-100">

            <SiteHeader />

            <section className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">

                <p className="text-7xl font-bold text-amber-500">
                    404
                </p>

                <h1 className="mt-6 text-3xl font-bold text-slate-900">
                    Page Not Found
                </h1>

                <p className="mt-4 max-w-md text-slate-600">
                    Sorry, the page you are looking for does not exist
                    or may have been moved.
                </p>

                <a
                    href="/"
                    className="mt-8 rounded-lg bg-amber-500 px-8 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
                >
                    Back to Home
                </a>

            </section>

            <SiteFooter />

        </main>
    );
}