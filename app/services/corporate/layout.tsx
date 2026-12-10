import type { ReactNode } from "react";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata("/services/corporate", "Corporate Cafeteria and Catering in Delhi NCR", "Explore ongoing workplace cafeteria service and corporate event catering from Delhi Delight in Delhi NCR.");

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
