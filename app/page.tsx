import { pageMetadata } from "@/libs/seo";
import HomePage from "./HomePage";

export const metadata = pageMetadata(
    "/",
    "College Hostel Mess Management in Delhi NCR",
    "Delhi Delight provides college hostel mess management in Delhi NCR. Explore recurring meal service and request a proposal for your campus."
);

export default function Page() {
    return <HomePage />;
}
