import type { ReactNode } from "react";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata("/contact", "Request a Catering Proposal", "Tell Delhi Delight about your institution, workplace or event and request a catering proposal in Delhi NCR.");

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
