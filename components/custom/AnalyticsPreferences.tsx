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

import {
    readClarityPreference,
    saveClarityPreference,
    subscribeToClarityPreference,
    syncClarityConsent,
} from "@/libs/clarity";

export default function AnalyticsPreferences() {
    const preference = useSyncExternalStore(
        subscribeToAnalyticsPreference,
        readAnalyticsPreference,
        () => undefined
    );
    const clarityAllowed = useSyncExternalStore(
        subscribeToClarityPreference,
        readClarityPreference,
        () => false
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
        if (mode !== null) syncClarityConsent(mode !== "blocked" && clarityAllowed);
    }, [mode, clarityAllowed]);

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
                <fieldset className="space-y-2 border-t border-[#1e1b4b]/20 pt-3">
                    <legend className="pr-2">Session replay</legend>
                    <p className="font-normal">Microsoft Clarity records page interactions such as clicks and scrolling to help us improve the site.</p>
                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={mode !== null && mode !== "blocked" && clarityAllowed}
                            disabled={mode === null || mode === "blocked"}
                            onChange={event => saveClarityPreference(event.currentTarget.checked)}
                        />
                        Allow Microsoft Clarity session replay
                    </label>
                    {mode !== null && mode !== "blocked" && clarityAllowed && (
                        <p className="text-xs font-normal">Turning off session replay reloads this page.</p>
                    )}
                </fieldset>
            </div>
        </details>
    );
}
