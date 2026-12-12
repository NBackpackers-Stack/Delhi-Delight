"use client";

import axios from "axios";
import { motion } from "framer-motion";
import {
    Clock,
    Facebook,
    Instagram,
    Linkedin,
    Mail,
    MapPin,
    Phone,
    Send,
    type LucideIcon
} from "lucide-react";
import { useRef, useState, type ComponentPropsWithoutRef, type FormEvent, type ReactNode } from "react";
import { trackAnalyticsEvent } from "@/libs/analytics";
import { contactEmail, contactPhone, contactPhoneDisplay } from "@/libs/contact";

const hostelMessService = "College hostel mess management";

export default function ContactPage() {
    const [service, setService] = useState("");
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const [error, setError] = useState("");
    const submitting = useRef(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (submitting.current) return;

        const form = event.currentTarget;
        const details = Object.fromEntries(
            [...new FormData(form)].map(([key, value]) => [key, String(value).trim()])
        );

        if (!details.name) {
            setStatus("error");
            setError("Please enter your name.");
            form.querySelector<HTMLInputElement>("#enquiry-name")?.focus();
            return;
        }

        if (!details.email && !details.phone) {
            setStatus("error");
            setError("Enter an email address or phone number so we can reply.");
            form.querySelector<HTMLInputElement>("#enquiry-email")?.focus();
            return;
        }

        if (details.phone && (
            !/^\+?[\d\s().-]+$/.test(details.phone) || !/^\d{7,15}$/.test(details.phone.replace(/\D/g, ""))
        )) {
            setStatus("error");
            setError("Enter a valid phone number with 7 to 15 digits.");
            form.querySelector<HTMLInputElement>("#enquiry-phone")?.focus();
            return;
        }

        submitting.current = true;
        setStatus("sending");
        setError("");

        try {
            const { data } = await axios.post<{ success?: boolean | string }>(
                "https://formsubmit.co/ajax/" + contactEmail,
                details,
                { headers: { Accept: "application/json" }, timeout: 15000 }
            );
            if (data?.success !== true && data?.success !== "true") {
                throw new Error("Enquiry was not accepted");
            }

            form.reset();
            setService("");
            setStatus("success");
        } catch {
            setStatus("error");
            setError("We couldn’t confirm your enquiry. Please try again or call us.");
            return;
        } finally {
            submitting.current = false;
        }

        trackAnalyticsEvent("generate_lead");
    };

    return (
        <div className="bg-white min-h-screen pt-24 pb-12 relative overflow-hidden">
            {/* BACKGROUND ACCENTS */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4ACF50]/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#E91E63]/10 rounded-full blur-[100px]" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#FF9800]/10 rounded-full blur-[80px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16 md:mb-24 relative z-10"
                >
                    <span className="inline-block py-2 px-6 rounded-full bg-[#FF9800] text-[#1e1b4b] border-[3px] border-white text-xs font-black tracking-[0.2em] uppercase mb-4 shadow-[4px_4px_0px_0px_#1e1b4b] transform -rotate-2">
                        Get In Touch
                    </span>
                    <h1 className="text-4xl md:text-7xl font-black text-[#1e1b4b] tracking-tighter mb-6 drop-shadow-sm">
                        Request a <br />
                        <span className="text-[#4ACF50] text-shadow-sm">Catering Proposal</span>
                    </h1>
                    <p className="text-[#1e1b4b]/70 text-lg max-w-2xl mx-auto font-bold">
                        Planning college hostel mess service? Share your campus requirements for a proposal. You can also enquire about other catering services here.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">

                    {/* LEFT COLUMN: CONTACT INFO */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:col-span-2 space-y-10"
                    >
                        {/* Info Cards */}
                        <div className="space-y-6">
                            <InfoCard
                                icon={Phone}
                                title="Call Us"
                                content={<a href={"tel:" + contactPhone}>{contactPhoneDisplay}</a>}
                                subContent={<a href="tel:+919811228623">+91 9811228623</a>}
                            />
                            <InfoCard
                                icon={Mail}
                                title="Email Us"
                                content={<a href={"mailto:" + contactEmail}>{contactEmail}</a>}
                            />
                            <InfoCard
                                icon={MapPin}
                                title="Visit Us"
                                content="811, 8th floor Vikas Deep Building Nirman Vihar,"
                                subContent="Delhi, India - 110092"
                            />
                            <InfoCard
                                icon={Clock}
                                title="Office Hours"
                                content="Mon - Sat: 9:30 AM - 6:30 PM"
                                subContent="Sunday: By Appointment"
                            />
                        </div>

                        {/* Social Links */}
                        <div className="pt-8 border-t border-[#1e1b4b]/10">
                            <h3 className="text-[#1e1b4b] font-black mb-4">Follow Our Journey</h3>
                            <div className="flex gap-4">
                                <SocialLink icon={Instagram} label="Instagram" href="https://www.instagram.com/delhiidelight/" />
                                <SocialLink icon={Facebook} label="Facebook" href="https://www.facebook.com/profile.php?id=61569249144461" />
                                <SocialLink icon={Linkedin} label="LinkedIn" href="https://www.linkedin.com/in/delhi-delight-b47b63402/" />
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT COLUMN: FORM */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="lg:col-span-3"
                    >
                        <form data-clarity-mask="True" method="post" onSubmit={handleSubmit} aria-busy={status === "sending"} className="bg-white border-[3px] border-[#1e1b4b] p-8 md:p-10 rounded-[3rem] shadow-[12px_12px_0px_0px_#4ACF50] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF9800]/20 rounded-full blur-[40px] pointer-events-none" />
                            <fieldset disabled={status === "sending"} className="space-y-6">
                                <div className="grid gap-6 md:grid-cols-2">
                                    <InputGroup id="enquiry-name" name="name" label="Your name (required)" autoComplete="name" maxLength={120} required />
                                    <InputGroup id="enquiry-organisation" name="organisation" label="College, institution or business name" autoComplete="organization" maxLength={160} />
                                </div>
                                <div className="grid gap-6 md:grid-cols-2" aria-describedby="reply-details">
                                    <InputGroup id="enquiry-email" name="email" label="Email address" type="email" autoComplete="email" maxLength={254} />
                                    <InputGroup id="enquiry-phone" name="phone" label="Phone number" type="tel" autoComplete="tel" maxLength={32} />
                                </div>
                                <p id="reply-details" className="text-sm text-[#1e1b4b]/80">Provide at least one way for us to reach you.</p>

                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <label htmlFor="enquiry-service" className={labelClassName}>Service (required)</label>
                                        <select
                                            id="enquiry-service"
                                            name="eventType"
                                            className={inputClassName}
                                            value={service}
                                            onChange={event => setService(event.currentTarget.value)}
                                            required
                                        >
                                            <option value="" disabled>Select a service</option>
                                            <option value={hostelMessService}>{hostelMessService}</option>
                                            <option>School or college cafeteria</option>
                                            <option>Corporate cafeteria</option>
                                            <option>Hospital catering</option>
                                            <option>Corporate event</option>
                                            <option>Wedding or reception</option>
                                            <option>Private event</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                    <InputGroup id="enquiry-location" name="location" label="Service location" autoComplete="off" maxLength={160} />
                                    {service === hostelMessService && (
                                        <InputGroup
                                            id="enquiry-residents"
                                            name="estimatedResidents"
                                            label="Estimated hostel residents"
                                            type="number"
                                            min={1}
                                            step={1}
                                        />
                                    )}
                                    <InputGroup
                                        id="enquiry-volume"
                                        name="guests"
                                        label={service === hostelMessService ? "Estimated meals per day" : "Estimated meals per day or guests"}
                                        type="number"
                                        min={1}
                                        step={1}
                                    />
                                    <InputGroup
                                        id="enquiry-start-date"
                                        name="startDate"
                                        label="Intended start or event date (optional)"
                                        type="date"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="enquiry-message" className={labelClassName}>Any other details</label>
                                    <textarea
                                        id="enquiry-message"
                                        name="message"
                                        rows={4}
                                        maxLength={3000}
                                        className={inputClassName + " resize-y"}
                                        placeholder="Meal schedule, dietary needs, kitchen facilities or tender requirements."
                                    />
                                </div>

                                <p id="enquiry-privacy" className="scroll-mt-28 text-sm text-[#1e1b4b]/80">
                                    We use the details you provide to respond to your enquiry. This form sends those details through FormSubmit.
                                </p>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1e1b4b] bg-[#4ACF50] px-4 py-4 text-xl font-black text-[#1e1b4b] shadow-[6px_6px_0px_0px_#1e1b4b] transition-all hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_#1e1b4b] disabled:opacity-60"
                                >
                                    <Send size={24} aria-hidden="true" />
                                    {status === "sending" ? "Sending enquiry..." : "Send Enquiry"}
                                </motion.button>
                            </fieldset>

                            {status === "error" && <p role="alert" className="mt-5 font-semibold text-red-800">{error}</p>}
                            <p role="status" className={status === "success" ? "mt-5 font-semibold text-emerald-800" : "sr-only"}>
                                {status === "success" && "Thank you. Your enquiry was submitted."}
                                {status === "sending" && "Sending your enquiry."}
                            </p>
                        </form>
                    </motion.div>
                </div>

                {/* MAP SECTION */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mt-24 md:mt-32 rounded-[2.5rem] overflow-hidden border-[4px] border-[#1e1b4b] bg-white shadow-[12px_12px_0px_0px_#1e1b4b] h-[400px] relative transition-all duration-700"
                >
                    <iframe
                        title="Map of Delhi"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d77.0688975472578!3d28.52766649197906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sus!4v1706692800000!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                    <div className="absolute bottom-4 right-4 bg-white text-emerald-950 px-4 py-2 rounded-lg text-xs font-bold shadow-lg pointer-events-none">
                        📍 Serving All of Delhi NCR
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

// SUB-COMPONENTS

const InfoCard = ({ icon: Icon, title, content, subContent }: { icon: LucideIcon; title: string; content: ReactNode; subContent?: ReactNode }) => (
    <div className="flex items-start gap-4 group">
        <div className="w-14 h-14 rounded-2xl bg-white border-2 border-[#1e1b4b] flex items-center justify-center text-[#1e1b4b] group-hover:bg-[#4ACF50] group-hover:text-[#1e1b4b] transition-all duration-300 shadow-[4px_4px_0px_0px_#1e1b4b] shrink-0 group-hover:-translate-y-1">
            <Icon size={24} strokeWidth={2.5} />
        </div>
        <div>
            <h4 className="text-[#E91E63] text-sm font-black uppercase tracking-wider mb-1 transition-colors">{title}</h4>
            <p className="text-[#1e1b4b] font-bold text-xl leading-tight">{content}</p>
            {subContent && <p className="text-[#1e1b4b]/70 mt-1 font-medium">{subContent}</p>}
        </div>
    </div>
);

const SocialLink = ({ icon: Icon, href, label }: { icon: LucideIcon; href: string; label: string }) => (
    <a
        href={href}
        aria-label={label}
        className="w-12 h-12 rounded-full bg-white border-2 border-[#1e1b4b] flex items-center justify-center text-[#1e1b4b] hover:bg-[#E91E63] hover:text-white transition-all shadow-[4px_4px_0px_0px_#1e1b4b] hover:shadow-[2px_2px_0px_0px_#1e1b4b] hover:translate-x-[2px] hover:translate-y-[2px]"
    >
        <Icon size={20} strokeWidth={2.5} />
    </a>
);

const labelClassName = "ml-1 block text-sm font-black uppercase tracking-wide text-[#1e1b4b]";
const inputClassName = "w-full rounded-xl border-2 border-[#1e1b4b] bg-white px-4 py-3 font-bold text-[#1e1b4b] shadow-[4px_4px_0px_0px_#1e1b4b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00703C]";

function InputGroup({ label, id, ...input }: ComponentPropsWithoutRef<"input"> & { label: string; id: string }) {
    return (
        <div className="space-y-2">
            <label htmlFor={id} className={labelClassName}>{label}</label>
            <input id={id} className={inputClassName} {...input} />
        </div>
    );
}
