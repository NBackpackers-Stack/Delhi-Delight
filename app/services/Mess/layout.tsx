import type { ReactNode } from "react";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata("/services/Mess", "Hostel and University Mess Services in Delhi NCR", "Explore recurring mess services for hostels, colleges and universities, including planned menus and daily meal service.");

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
