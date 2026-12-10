import type { ReactNode } from "react";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata("/services/wedding", "Wedding Catering in Delhi NCR", "Explore Delhi Delight’s wedding catering, from menu planning and live counters to service for wedding celebrations and receptions.");

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
