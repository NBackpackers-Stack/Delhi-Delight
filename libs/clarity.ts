const projectId = "zrt03f0zmt";
const preferenceKey = "delhi-delight-session-replay";
const preferenceChanged = "delhi-delight-session-replay-changed";

type ClarityConsent = {
    analytics_Storage: "granted" | "denied";
    ad_Storage: "denied";
};

type ClarityTag = {
    (command: "consentv2", consent: ClarityConsent): void;
    q?: IArguments[];
};

let sessionChoice: boolean | undefined;
let script: HTMLScriptElement | undefined;
let stopping = false;

export function readClarityPreference() {
    try {
        return window.localStorage.getItem(preferenceKey) === "granted";
    } catch {
        return sessionChoice ?? false;
    }
}

export function subscribeToClarityPreference(onChange: () => void) {
    function onStorage(event: StorageEvent) {
        if (event.key === preferenceKey || event.key === null) onChange();
    }

    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", onChange);
    window.addEventListener(preferenceChanged, onChange);
    return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener("pageshow", onChange);
        window.removeEventListener(preferenceChanged, onChange);
    };
}

export function saveClarityPreference(allowed: boolean) {
    sessionChoice = allowed;
    try {
        if (allowed) window.localStorage.setItem(preferenceKey, "granted");
        else window.localStorage.removeItem(preferenceKey);
    } catch {
        // Keep the choice in this document if browser storage is unavailable.
    }

    if (!allowed) syncClarityConsent(false);
    window.dispatchEvent(new Event(preferenceChanged));
}

export function syncClarityConsent(allowed: boolean) {
    const browser = window as Window & { clarity?: ClarityTag };

    if (!allowed) {
        if (!script || stopping) return;
        stopping = true;
        browser.clarity?.("consentv2", { analytics_Storage: "denied", ad_Storage: "denied" });
        script.remove();
        // Cookie denial can leave cookieless collection active in an already loaded tag.
        window.location.reload();
        return;
    }

    if (script || stopping) return;

    const queue: ClarityTag = function () {
        // eslint-disable-next-line prefer-rest-params -- Match Microsoft's tag queue format.
        (queue.q ??= []).push(arguments);
    };
    browser.clarity ??= queue;
    browser.clarity("consentv2", { analytics_Storage: "granted", ad_Storage: "denied" });

    script = document.createElement("script");
    script.async = true;
    script.src = "https://www.clarity.ms/tag/" + projectId;
    document.head.append(script);
}
