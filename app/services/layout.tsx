import type { ReactNode } from "react";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata("/services", "Catering and Food Services in Delhi NCR", "Compare school cafeterias, hostel mess services, hospital catering, corporate cafeteria services, weddings and private event catering.");

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
