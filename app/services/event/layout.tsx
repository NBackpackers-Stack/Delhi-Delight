import type { ReactNode } from "react";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata("/services/event", "Private Event Catering in Delhi NCR", "Plan food service for private parties and celebrations with Delhi Delight’s menu and live counter options.");

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
