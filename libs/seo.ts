import type { Metadata } from "next";

export const siteName = "Delhi Delight";
export const siteUrl = "https://delhiidelight.com";

export function pageMetadata(path: string, title: string, description: string): Metadata {
    const socialTitle = title + " | " + siteName;
    const image = { url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "Delhi Delight logo" };

    return {
        title: { absolute: socialTitle },
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            siteName,
            url: path,
            title: socialTitle,
            description,
            images: [image],
        },
        twitter: {
            card: "summary",
            title: socialTitle,
            description,
            images: [image.url],
        },
    };
}
