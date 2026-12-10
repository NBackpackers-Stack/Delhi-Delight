import type { ReactNode } from "react";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata("/services/cafeteria", "School and College Canteen Services in Delhi NCR", "Explore school and college cafeteria services from Delhi Delight and discuss your canteen’s daily meal requirements.");

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
