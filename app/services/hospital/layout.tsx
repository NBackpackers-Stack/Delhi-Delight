import type { ReactNode } from "react";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata("/services/hospital", "Hospital Catering in Delhi NCR", "Explore hospital catering for patients, staff and visitors and discuss your facility’s meal requirements with Delhi Delight.");

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
