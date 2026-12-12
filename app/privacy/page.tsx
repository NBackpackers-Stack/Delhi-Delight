import Link from "next/link";
import { contactEmail } from "@/libs/contact";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata(
    "/privacy",
    "Privacy and Cookies",
    "How Delhi Delight uses enquiry information, analytics, session replay and browser storage, and how to manage your choices."
);

export default function PrivacyPage() {
    return (
        <main className="mx-auto max-w-3xl px-6 pb-16 pt-32 text-[#1e1b4b]">
            <h1 className="text-4xl font-black sm:text-5xl">Privacy and Cookies</h1>
            <div className="mt-8 space-y-8 leading-relaxed">
                <section>
                    <h2 className="text-xl font-black">Catering enquiries</h2>
                    <p className="mt-2">
                        We use the contact details and catering requirements you provide to respond to your enquiry.
                        Our contact form sends those details through{" "}
                        <Link className="underline" href="https://formsubmit.co/privacy.pdf">FormSubmit</Link>.
                        We do not include enquiry fields in our Google Analytics events.
                    </p>
                </section>
                <section>
                    <h2 className="text-xl font-black">Analytics and browser storage</h2>
                    <p className="mt-2">
                        Google Analytics 4 measures page visits, successful enquiry submissions, and phone and WhatsApp link clicks.
                        When analytics is on, it may set cookies such as <code>_ga</code> and <code>_ga_*</code> to distinguish visitors and sessions.
                        The site also uses browser storage to remember your analytics choice.
                    </p>
                    <p className="mt-2">
                        We use a broad location signal from our hosting service to choose the analytics setting. Where prior consent
                        is required, or your location is unavailable, analytics stays off unless you allow it. In approved locations,
                        it can run by default. Global Privacy Control turns analytics off.
                    </p>
                    <p className="mt-2">
                        Open <Link className="underline" href="#analytics-settings">Analytics settings</Link> in the footer to change
                        your choice. Turning analytics off stops future collection on this site. You can remove cookies already
                        stored using your browser settings.
                        Learn more about <Link className="underline" href="https://policies.google.com/technologies/partner-sites">how Google uses data from websites</Link>.
                    </p>
                </section>
                <section>
                    <h2 className="text-xl font-black">Microsoft Clarity session replay</h2>
                    <p className="mt-2">
                        If you allow session replay, Microsoft Clarity creates recordings and heatmaps from interactions such as clicks
                        and scrolling. It may set <code>_clck</code> and <code>_clsk</code> cookies. The enquiry form is masked in recordings.
                    </p>
                    <p className="mt-2">
                        Use Analytics settings in the footer to turn session replay on or off. Turning it off reloads the page to
                        stop the recorder. Global Privacy Control keeps session replay off.
                        See the <Link className="underline" href="https://www.microsoft.com/privacy/privacystatement">Microsoft Privacy Statement</Link>.
                    </p>
                </section>
                <section>
                    <h2 className="text-xl font-black">Embedded maps</h2>
                    <p className="mt-2">
                        The contact page includes an embedded Google Maps preview. Google may process technical information, such as
                        your IP address, when your browser loads the map.
                    </p>
                </section>
                <section>
                    <h2 className="text-xl font-black">Privacy questions</h2>
                    <p className="mt-2">
                        Email <a className="underline" href={"mailto:" + contactEmail}>{contactEmail}</a>.
                    </p>
                </section>
            </div>
        </main>
    );
}
