import type { ReactNode } from "react";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata("/gallery", "Food and Catering Gallery", "Browse Delhi Delight’s food and catering gallery for a look at dishes, service and presentation.");

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
