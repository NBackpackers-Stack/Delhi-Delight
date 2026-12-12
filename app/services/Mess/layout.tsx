import type { ReactNode } from "react";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata(
    "/services/Mess",
    "College and University Mess Services in Delhi NCR",
    "Plan recurring hostel meals, menu approvals and staffing for your college or university. Request a Delhi Delight mess management proposal."
);

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
