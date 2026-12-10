export const analyticsMeasurementId = "G-F39N4PSP0R";

type Preference = "granted" | "denied" | null;
type AnalyticsEvent = "generate_lead" | "click_call" | "click_whatsapp";

const preferenceKey = "delhi-delight-analytics";
const preferenceChanged = "delhi-delight-analytics-changed";
const disabledKey = `ga-disable-${analyticsMeasurementId}` as const;
const advertisingConsent = {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
};

type AnalyticsWindow = Window & {
    dataLayer?: IArguments[];
    gtag?: (...args: unknown[]) => void;
    [disabledKey]?: boolean;
};

let sessionPreference: Preference = null;
let analyticsEnabled = false;

export function readAnalyticsPreference(): Preference {
    try {
        const preference = window.localStorage.getItem(preferenceKey);
        return preference === "granted" || preference === "denied" ? preference : null;
    } catch {
        return sessionPreference;
    }
}

export function subscribeToAnalyticsPreference(onChange: () => void) {
    const onStorage = (event: StorageEvent) => {
        if (event.key === preferenceKey || event.key === null) onChange();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener(preferenceChanged, onChange);
    return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener(preferenceChanged, onChange);
    };
}

export function syncAnalyticsPreference(preference: Preference) {
    const browser = window as AnalyticsWindow;
    const enabled = preference === "granted";
    browser[disabledKey] = !enabled;
    if (enabled === analyticsEnabled) return;

    analyticsEnabled = enabled;
    const consent = { ...advertisingConsent, analytics_storage: enabled ? "granted" : "denied" };
    if (browser.gtag) {
        browser.gtag("consent", "update", consent);
        return;
    }
    if (!enabled) return;

    const dataLayer = browser.dataLayer ??= [];
    browser.gtag = function () {
        // eslint-disable-next-line prefer-rest-params -- Use the Google tag queue's standard arguments object.
        dataLayer.push(arguments);
    };
    browser.gtag("consent", "default", { ...advertisingConsent, analytics_storage: "denied" });
    browser.gtag("consent", "update", consent);
    browser.gtag("js", new Date());
    browser.gtag("config", analyticsMeasurementId, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + analyticsMeasurementId;
    document.head.append(script);
}

export function saveAnalyticsPreference(preference: Exclude<Preference, null>) {
    sessionPreference = preference;
    try {
        window.localStorage.setItem(preferenceKey, preference);
    } catch {
        // Keep the choice for this page when storage is unavailable.
    }
    syncAnalyticsPreference(preference);
    window.dispatchEvent(new Event(preferenceChanged));
}

export function trackAnalyticsEvent(event: AnalyticsEvent) {
    if (!analyticsEnabled || readAnalyticsPreference() !== "granted") return;
    const browser = window as AnalyticsWindow;
    const params = event === "generate_lead" ? { form_id: "catering_enquiry" } : {};
    browser.gtag?.("event", event, { ...params, send_to: analyticsMeasurementId });
}
