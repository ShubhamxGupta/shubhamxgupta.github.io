"use client";

import React, {useEffect, useState} from "react";
import {useForm, type RegisterOptions} from "react-hook-form";
import emailjs from "@emailjs/browser";
import {clsx} from "clsx";
import Section from "@/components/ui/Section";
import {EMAIL} from "@/data/navigation";

type FormData = {name: string; email: string; subject: string; message: string};

// Public identifiers by design: EmailJS keys are meant to be used in the browser
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_1t2353f";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_ptdjfpp";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "Fl7b-_RebQoV8iqIJ";

const BUTTON_TEXT = {idle: "Send message", sending: "Sending…", success: "Message sent", error: "Try again"};

export default function Contact() {
    const [status, setStatus] = useState<keyof typeof BUTTON_TEXT>("idle");
    const {register, handleSubmit, reset, formState: {errors}} = useForm<FormData>();

    useEffect(() => {
        if (status !== "success") return;
        const timer = setTimeout(() => setStatus("idle"), 5000);
        return () => clearTimeout(timer);
    }, [status]);

    const onSubmit = async (data: FormData) => {
        setStatus("sending");
        try {
            await emailjs.send(SERVICE_ID, TEMPLATE_ID, data, {publicKey: PUBLIC_KEY});
            setStatus("success");
            reset();
        } catch (error) {
            console.error("EmailJS Error:", error);
            setStatus("error");
        }
    };

    /** Everything an input needs, including the link to its error message. */
    const field = (name: keyof FormData, rules: RegisterOptions<FormData>) => ({
        id: `contact-${name}`,
        "aria-invalid": !!errors[name],
        "aria-describedby": errors[name] && `contact-${name}-error`,
        className:
            "w-full rounded-xl border border-line bg-page px-4 py-3 outline-none placeholder:text-faint focus:border-accent focus:ring-2 focus:ring-accent/30 aria-invalid:border-rose-500",
        ...register(name, rules),
    });

    return (
        <Section id="contact" title="Let's build together" intro="Have an engineering challenge, a research question or an idea? My inbox is open.">
            <div className="grid gap-12 md:grid-cols-[2fr_3fr] md:gap-14">
                <dl className="space-y-6">
                    <div>
                        <dt className="text-faint">Email</dt>
                        <dd className="mt-1 text-lg font-medium wrap-anywhere">
                            <a href={`mailto:${EMAIL}`} className="text-accent hover:underline">{EMAIL}</a>
                        </dd>
                    </div>
                    <div>
                        <dt className="text-faint">Location</dt>
                        <dd className="mt-1 text-lg font-medium">Jaipur / Bangalore, India</dd>
                    </div>
                </dl>

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field name="name" label="Name" error={errors.name?.message}>
                            <input autoComplete="name" {...field("name", {required: "Name is required"})} />
                        </Field>
                        <Field name="email" label="Email" error={errors.email?.message}>
                            <input
                                type="email"
                                autoComplete="email"
                                {...field("email", {
                                    required: "Email is required",
                                    pattern: {value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Enter a valid email address"},
                                })}
                            />
                        </Field>
                    </div>
                    <Field name="subject" label="Subject" error={errors.subject?.message}>
                        <input {...field("subject", {required: "Subject is required"})} />
                    </Field>
                    <Field name="message" label="Message" error={errors.message?.message}>
                        <textarea rows={5} {...field("message", {required: "Message is required"})} />
                    </Field>

                    <button
                        type="submit"
                        disabled={status === "sending"}
                        className={clsx(
                            "h-12 w-full cursor-pointer rounded-xl px-8 font-medium text-white transition active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 sm:w-auto",
                            status === "success" ? "bg-emerald-700" : "bg-indigo-600 hover:bg-indigo-500",
                        )}
                    >
                        <span aria-live="polite">{BUTTON_TEXT[status]}</span>
                    </button>
                    {status === "error" && (
                        <p role="alert" className="text-rose-700 dark:text-rose-400">
                            Your message couldn&apos;t be sent. Please try again, or email me at{" "}
                            <a href={`mailto:${EMAIL}`} className="wrap-anywhere underline">{EMAIL}</a>.
                        </p>
                    )}
                </form>
            </div>
        </Section>
    );
}

function Field({name, label, error, children}: Readonly<{
    name: keyof FormData;
    label: string;
    error?: string;
    children: React.ReactNode;
}>) {
    return (
        <div>
            <label htmlFor={`contact-${name}`} className="mb-1.5 block font-medium">{label}</label>
            {children}
            {error && (
                <p id={`contact-${name}-error`} role="alert" className="mt-1.5 text-sm text-rose-700 dark:text-rose-400">{error}</p>
            )}
        </div>
    );
}
