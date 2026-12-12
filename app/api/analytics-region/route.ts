import { timingSafeEqual } from "node:crypto";

export const dynamic = "force-dynamic";

const optInCountries = new Set([
    "AT", "AX", "BE", "BG", "CH", "CY", "CZ", "DE", "DK", "EE", "ES", "FI",
    "FR", "GB", "GF", "GG", "GP", "GR", "HR", "HU", "IE", "IM", "IS", "IT",
    "JE", "LI", "LT", "LU", "LV", "MF", "MQ", "MT", "NL", "NO", "PL", "PT",
    "RE", "RO", "SE", "SI", "SK", "YT",
]);

function trustedLocation(headers: Headers) {
    if (process.env.ANALYTICS_GEO_SOURCE === "vercel" && process.env.VERCEL === "1") {
        return {
            country: headers.get("x-vercel-ip-country"),
            region: headers.get("x-vercel-ip-country-region"),
        };
    }

    const source = process.env.ANALYTICS_GEO_SOURCE;
    if (source !== "cloudflare" && source !== "proxy") return null;

    // The edge must strip incoming geo headers and supply its own values and proof.
    const configuredSecret = Buffer.from(process.env.ANALYTICS_GEO_PROXY_SECRET ?? "");
    const requestSecret = Buffer.from(headers.get("x-delhi-geo-proof") ?? "");
    if (configuredSecret.length < 32 || requestSecret.length !== configuredSecret.length ||
        !timingSafeEqual(configuredSecret, requestSecret)) return null;

    return source === "cloudflare"
        ? { country: headers.get("cf-ipcountry"), region: headers.get("cf-region-code") }
        : { country: headers.get("x-delhi-geo-country"), region: headers.get("x-delhi-geo-region") };
}

function allowsAutomaticAnalytics(headers: Headers) {
    const location = trustedLocation(headers);
    const country = location?.country?.trim().toUpperCase();
    if (!country || !/^[A-Z]{2}$/.test(country) || optInCountries.has(country) ||
        country === "XX" || country === "ZZ" || country === "EU") return false;

    const allowed = new Set(
        (process.env.ANALYTICS_AUTO_REGIONS ?? "").split(",").map(value => value.trim().toUpperCase())
    );
    const rawRegion = location?.region?.trim().toUpperCase() ?? "";
    const region = rawRegion.startsWith(country + "-") ? rawRegion.slice(3) : rawRegion;

    // US and Canadian subdivisions need separate approval.
    if (country !== "US" && country !== "CA" && allowed.has(country)) return true;
    return /^[A-Z0-9]{1,3}$/.test(region) && allowed.has(country + "-" + region);
}

export function GET(request: Request) {
    const mode = request.headers.get("sec-gpc") === "1"
        ? "blocked"
        : allowsAutomaticAnalytics(request.headers) ? "automatic" : "opt-in";

    return Response.json({ mode }, {
        headers: { "Cache-Control": "private, no-store" },
    });
}
