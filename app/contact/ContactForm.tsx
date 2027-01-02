
"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
    const [message, setMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);

        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const subject = String(formData.get("subject") || "").trim();
        const text = String(formData.get("message") || "").trim();

        setIsSuccess(false);

        if (!name || !email || !subject || !text) {
            setMessage("Please fill in all fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            setMessage("Please enter a valid email address.");
            return;
        }

        setMessage("Message sent successfully!");
        setIsSuccess(true);
        form.reset();
    }

    const inputStyle = {
        color: "#000000",
        WebkitTextFillColor: "#000000",
        backgroundColor: "#ffffff",
    } as const;

    const inputClass =
        "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 !text-black placeholder:!text-slate-500 outline-none transition focus:border-amber-500 focus:!text-black";

    return (
        <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">
                Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Your Name
                    </label>
                    <input
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        style={inputStyle}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Email Address
                    </label>
                    <input
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        style={inputStyle}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Subject
                    </label>
                    <input
                        name="subject"
                        type="text"
                        placeholder="Message subject"
                        style={inputStyle}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Message
                    </label>
                    <textarea
                        name="message"
                        rows={5}
                        placeholder="Write your message..."
                        style={inputStyle}
                        className={`${inputClass} resize-none`}
                    />
                </div>

                {message && (
                    <p
                        role="status"
                        aria-live="polite"
                        className={`rounded-lg px-4 py-3 text-sm font-semibold ${
                            isSuccess
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-700"
                        }`}
                    >
                        {message}
                    </p>
                )}

                <button
                    type="submit"
                    className="w-full rounded-lg bg-amber-400 px-6 py-3 font-bold !text-black transition hover:bg-amber-300"
                >
                    Send Message
                </button>

            </form>
        </div>
    );
}
