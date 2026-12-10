import type { ReactNode } from "react";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata("/about", "About Delhi Delight Caterers", "Meet Delhi Delight Caterers and learn about its approach to food service for institutions, workplaces and events in Delhi NCR.");

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
