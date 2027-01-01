"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
    Mail,
    MapPin,
    Phone,
    ArrowRight,
    CheckCircle2,
    AlertCircle,
    Loader2,
    ChevronDown,
    type LucideIcon,
} from "lucide-react";
import { FOOTER_CONTACT } from "@/components/v2/content";
import Aurora from "@/components/v2/Aurora";

type SupportFormData = {
    name: string;
    email: string;
    contactNumber: string;
    category: string;
    message: string;
};

type FormErrors = Partial<Record<keyof SupportFormData, string>>;

const CONTACT_NUMBER_REGEX = /^\+?[0-9]{10,15}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CATEGORIES = [
    "General Inquiry",
    "Technical Support",
    "Billing",
    "Partnership",
    "Feedback",
] as const;

const validateField = (field: keyof SupportFormData, value: string): string => {
    switch (field) {
        case "name": {
            const normalized = value.trim();
            if (normalized.length < 2) return "Name must be at least 2 characters long";
            if (normalized.length > 100) return "Name cannot exceed 100 characters";
            return "";
        }
        case "email": {
            const normalized = value.trim().toLowerCase();
            if (!EMAIL_REGEX.test(normalized)) return "Please enter a valid email address";
            return "";
        }
        case "contactNumber":
            if (!CONTACT_NUMBER_REGEX.test(value.trim())) {
                return "Contact number must be 10-15 digits, optionally prefixed with +";
            }
            return "";
        case "category":
            if (!value.trim()) return "Please select a category";
            return "";
        case "message": {
            const normalized = value.trim();
            if (normalized.length < 10) return "Message must be at least 10 characters long";
            if (normalized.length > 2000) return "Message cannot exceed 2000 characters";
            return "";
        }
        default:
            return "";
    }
};

const validateForm = (data: SupportFormData): FormErrors => {
    const errors: FormErrors = {};
    (Object.keys(data) as Array<keyof SupportFormData>).forEach((field) => {
        const error = validateField(field, data[field]);
        if (error) errors[field] = error;
    });
    return errors;
};

const normalizeFormData = (data: SupportFormData): SupportFormData => ({
    ...data,
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    contactNumber: data.contactNumber.trim(),
    category: data.category.trim(),
    message: data.message.trim(),
});

/* ── Shared field primitives: light controls on the white form card ───── */

const CONTROL_BASE =
    "w-full rounded-xl border border-v2-ink/10 bg-[#f3f3f4] px-4 py-3 text-[15px] text-v2-ink outline-none transition-colors placeholder:text-v2-ink/35 focus:border-v2-gold-2 focus:bg-white";

const CONTROL_INVALID = "border-red-500/60 focus:border-red-500/60";

const controlClass = (invalid: boolean) => cn(CONTROL_BASE, invalid && CONTROL_INVALID);

function Field({
    label,
    htmlFor,
    error,
    children,
}: {
    label: string;
    htmlFor: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <label htmlFor={htmlFor} className="mb-2 block text-sm text-v2-ink/70">
                {label}
            </label>
            {children}
            {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
        </div>
    );
}

/** One way to reach us: a row in the contact list, not a card of its own. */
function ContactRow({
    icon: Icon,
    label,
    children,
}: {
    icon: LucideIcon;
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-center gap-4 py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-v2-gold shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
                <dt className="text-sm text-white/50">{label}</dt>
                <dd className="text-base text-white">{children}</dd>
            </div>
        </div>
    );
}

/* ── Page section ─────────────────────────────────────────────────────── */

const Support = () => {
    const [formData, setFormData] = useState<SupportFormData>({
        name: "",
        email: "",
        contactNumber: "",
        category: "General Inquiry",
        message: "",
    });

    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
    const [touchedFields, setTouchedFields] = useState<Partial<Record<keyof SupportFormData, boolean>>>({});
    const [hasSubmitted, setHasSubmitted] = useState(false);

    /** A field shows its error only once the user has left it or tried to submit. */
    const errorFor = (field: keyof SupportFormData) =>
        (touchedFields[field] || hasSubmitted) && fieldErrors[field]
            ? fieldErrors[field]
            : undefined;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const fieldName = name as keyof SupportFormData;
        setFormData((prev) => ({ ...prev, [fieldName]: value }));

        if (touchedFields[fieldName] || hasSubmitted) {
            const error = validateField(fieldName, value);
            setFieldErrors((prev) => ({ ...prev, [fieldName]: error || undefined }));
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const fieldName = name as keyof SupportFormData;

        setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
        const error = validateField(fieldName, value);
        setFieldErrors((prev) => ({ ...prev, [fieldName]: error || undefined }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setHasSubmitted(true);
        setErrorMessage("");

        const normalizedData = normalizeFormData(formData);
        const errors = validateForm(normalizedData);
        setFieldErrors(errors);
        setFormData(normalizedData);

        if (Object.keys(errors).length > 0) {
            setStatus("idle");
            return;
        }

        setStatus("loading");

        try {
            const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;
            if (!apiBase) throw new Error("NEXT_PUBLIC_API_BASE_URL is not set");

            const response = await fetch(`${apiBase}/api/form`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(normalizedData),
            });

            if (!response.ok) {
                throw new Error("Failed to submit form");
            }

            setStatus("success");
            setFormData({
                name: "",
                email: "",
                contactNumber: "",
                category: "General Inquiry",
                message: "",
            });
            setFieldErrors({});
            setTouchedFields({});
            setHasSubmitted(false);
        } catch (error) {
            if (process.env.NODE_ENV === "development") {
                console.error("Error submitting form:", error);
            }
            // TODO: forward `error` to an error-monitoring service (e.g. PostHog captureException / Sentry) in production.
            setStatus("error");
            setErrorMessage("Something went wrong. Please try again later.");
        }
    };

    return (
        <section className="relative overflow-hidden bg-v2-navy pb-20 pt-32 md:pb-28 md:pt-40">
            <Aurora variant="beam" />

            <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-6 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
                {/* Heading and the direct ways to reach us */}
                <div className="min-w-0">
                    <h1 className="font-display text-[2.5rem] font-normal leading-[1.06] tracking-tight text-white md:text-6xl">
                        Talk to the Brokwise team.
                    </h1>
                    <p className="mt-6 max-w-md text-base leading-relaxed text-white/60 md:text-lg">
                        A question about the platform, your account or billing? Write to
                        us and a person from our team will reply.
                    </p>

                    <dl className="mt-10 max-w-md divide-y divide-white/10 border-y border-white/10">
                        <ContactRow icon={Phone} label="Call us">
                            <a
                                href={FOOTER_CONTACT.phoneHref}
                                className="transition-colors hover:text-v2-gold"
                            >
                                {FOOTER_CONTACT.phone}
                            </a>
                        </ContactRow>
                        <ContactRow icon={Mail} label="Email">
                            <a
                                href={`mailto:${FOOTER_CONTACT.email}`}
                                className="transition-colors hover:text-v2-gold"
                            >
                                {FOOTER_CONTACT.email}
                            </a>
                        </ContactRow>
                        <ContactRow icon={MapPin} label="Office">
                            {FOOTER_CONTACT.address.join(", ")}
                        </ContactRow>
                    </dl>

                    <p className="mt-8 max-w-md text-sm text-white/60">
                        Looking for a quick answer?{" "}
                        <Link
                            href="/#faq"
                            className="inline-flex items-center gap-1.5 text-v2-gold underline-offset-4 hover:underline"
                        >
                            Read the FAQs
                            <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    </p>
                </div>

                {/* Message form */}
                <div className="v2-bento min-w-0 p-6 md:p-10">
                    <h2 className="font-display text-2xl font-normal tracking-tight text-v2-ink md:text-[1.75rem]">
                        Send us a message
                    </h2>

                    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <Field label="Name" htmlFor="name" error={errorFor("name")}>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    autoComplete="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    aria-invalid={Boolean(errorFor("name"))}
                                    className={controlClass(Boolean(errorFor("name")))}
                                    placeholder="Amit Jain"
                                />
                            </Field>

                            <Field label="Email" htmlFor="email" error={errorFor("email")}>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    autoComplete="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    aria-invalid={Boolean(errorFor("email"))}
                                    className={controlClass(Boolean(errorFor("email")))}
                                    placeholder="you@email.com"
                                />
                            </Field>
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <Field
                                label="Contact number"
                                htmlFor="contactNumber"
                                error={errorFor("contactNumber")}
                            >
                                <input
                                    type="tel"
                                    id="contactNumber"
                                    name="contactNumber"
                                    autoComplete="tel"
                                    value={formData.contactNumber}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    aria-invalid={Boolean(errorFor("contactNumber"))}
                                    className={controlClass(Boolean(errorFor("contactNumber")))}
                                    placeholder="+919000000000"
                                />
                            </Field>

                            <Field label="Topic" htmlFor="category" error={errorFor("category")}>
                                <div className="relative">
                                    <select
                                        id="category"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        aria-invalid={Boolean(errorFor("category"))}
                                        className={cn(
                                            controlClass(Boolean(errorFor("category"))),
                                            "cursor-pointer appearance-none pr-11",
                                        )}
                                    >
                                        {CATEGORIES.map((category) => (
                                            <option key={category} value={category}>
                                                {category}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown
                                        aria-hidden
                                        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-v2-ink/50"
                                    />
                                </div>
                            </Field>
                        </div>

                        <Field label="Message" htmlFor="message" error={errorFor("message")}>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                value={formData.message}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                aria-invalid={Boolean(errorFor("message"))}
                                className={cn(controlClass(Boolean(errorFor("message"))), "resize-none")}
                                placeholder="How can we help you?"
                            />
                        </Field>

                        {status === "success" ? (
                            <p
                                role="status"
                                className="flex items-center justify-center gap-2 rounded-[14px] border border-emerald-600/20 bg-emerald-50 px-6 py-3.5 text-sm font-medium text-emerald-700"
                            >
                                <CheckCircle2 className="h-4 w-4" />
                                Message sent. We will get back to you soon.
                            </p>
                        ) : (
                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="v2-btn v2-btn-gold inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-base font-medium disabled:cursor-wait disabled:opacity-70"
                            >
                                {status === "loading" ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Sending
                                    </>
                                ) : (
                                    "Send message"
                                )}
                            </button>
                        )}

                        {status === "error" && (
                            <div
                                role="alert"
                                className="flex items-center gap-2.5 rounded-xl border border-red-500/20 bg-red-50 p-3.5 text-sm text-red-700"
                            >
                                <AlertCircle className="h-4 w-4 shrink-0" />
                                <p>{errorMessage}</p>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Support;
