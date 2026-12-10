"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
    readAnalyticsPreference,
    saveAnalyticsPreference,
    subscribeToAnalyticsPreference,
    syncAnalyticsPreference,
    trackAnalyticsEvent,
} from "@/libs/analytics";

export default function AnalyticsPreferences() {
    const preference = useSyncExternalStore(
        subscribeToAnalyticsPreference,
        readAnalyticsPreference,
        () => undefined
    );
    const [opened, setOpened] = useState(false);
    const settingsButton = useRef<HTMLButtonElement>(null);
    const visible = preference === null || opened;

    useEffect(() => {
        if (preference !== undefined) syncAnalyticsPreference(preference);
    }, [preference]);

    useEffect(() => {
        function onContactClick(event: MouseEvent) {
            if (!(event.target instanceof Element)) return;
            const href = event.target.closest("a[href]")?.getAttribute("href");
            if (href?.startsWith("tel:")) trackAnalyticsEvent("click_call");
            if (href?.startsWith("https://wa.me/")) trackAnalyticsEvent("click_whatsapp");
        }

        document.addEventListener("click", onContactClick, true);
        return () => document.removeEventListener("click", onContactClick, true);
    }, []);

    function choose(choice: "granted" | "denied") {
        saveAnalyticsPreference(choice);
        setOpened(false);
        if (opened) settingsButton.current?.focus();
    }

    return (
        <>
            <button
                ref={settingsButton}
                type="button"
                aria-expanded={visible}
                aria-controls={visible ? "analytics-preferences" : undefined}
                className="text-inherit hover:text-[#E91E63]"
                onClick={() => setOpened(true)}
            >
                Analytics settings
            </button>
            {visible && (
                <section
                    id="analytics-preferences"
                    aria-labelledby="analytics-preferences-title"
                    className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-lg rounded-2xl border border-[#1e1b4b] bg-white p-5 text-[#1e1b4b] shadow-xl"
                >
                    <h2 id="analytics-preferences-title" className="text-base font-black">Optional analytics</h2>
                    <p className="mt-1 text-sm font-normal">
                        Allow Google Analytics to measure visits and how people contact us. You can change your choice in the footer.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <button type="button" onClick={() => choose("denied")} className="rounded-full border border-[#1e1b4b] px-4 py-2 text-sm font-bold">
                            Decline analytics
                        </button>
                        <button type="button" onClick={() => choose("granted")} className="rounded-full border border-[#1e1b4b] bg-[#4ACF50] px-4 py-2 text-sm font-bold">
                            Allow analytics
                        </button>
                    </div>
                </section>
            )}
        </>
    );
}
