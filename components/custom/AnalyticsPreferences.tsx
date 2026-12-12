"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
    getAnalyticsMode,
    readAnalyticsPreference,
    saveAnalyticsPreference,
    subscribeToAnalyticsPreference,
    syncAnalyticsPreference,
    trackAnalyticsEvent,
    type AnalyticsMode,
} from "@/libs/analytics";

export default function AnalyticsPreferences() {
    const preference = useSyncExternalStore(
        subscribeToAnalyticsPreference,
        readAnalyticsPreference,
        () => undefined
    );
    const [mode, setMode] = useState<AnalyticsMode | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        let active = true;
        const timeout = window.setTimeout(() => controller.abort(), 3000);

        void getAnalyticsMode(controller.signal).then(result => {
            window.clearTimeout(timeout);
            if (active) setMode(result);
        });

        return () => {
            active = false;
            window.clearTimeout(timeout);
            controller.abort();
        };
    }, []);

    useEffect(() => {
        if (mode !== null && preference !== undefined) {
            syncAnalyticsPreference(preference, mode);
        }
    }, [mode, preference]);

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

    const enabled = mode !== null && mode !== "blocked" && (
        preference === "granted" || (preference === null && mode === "automatic")
    );

    return (
        <details id="analytics-settings" className="scroll-mt-28">
            <summary className="cursor-pointer hover:text-[#E91E63]">Analytics settings</summary>
            <div className="mt-2 max-w-xs space-y-3 text-[#1e1b4b]">
                <p className="font-normal">Google Analytics measures page visits, enquiries and contact link clicks.</p>
                <p role="status" className="font-normal">
                    {mode === null ? "Checking your analytics settings." :
                        mode === "blocked" ? "Analytics is off because your browser requests Global Privacy Control." :
                        enabled ? "Analytics is on for this browser." : "Analytics is off for this browser."}
                </p>
                {mode !== null && mode !== "blocked" && (
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            className="rounded-full border border-[#1e1b4b] px-3 py-1"
                            aria-pressed={!enabled}
                            onClick={() => saveAnalyticsPreference("denied", mode)}
                        >
                            Turn off analytics
                        </button>
                        <button
                            type="button"
                            className="rounded-full border border-[#1e1b4b] px-3 py-1"
                            aria-pressed={enabled}
                            onClick={() => saveAnalyticsPreference("granted", mode)}
                        >
                            Allow analytics
                        </button>
                    </div>
                )}
            </div>
        </details>
    );
}
