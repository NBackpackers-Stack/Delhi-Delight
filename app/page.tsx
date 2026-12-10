import HomePage from "./HomePage";
import { pageMetadata } from "@/libs/seo";

export const metadata = pageMetadata("/", "Institutional Catering in Delhi NCR", "Explore catering for schools, colleges, hospitals and workplaces in Delhi NCR, including canteen, cafeteria and hostel mess services.");

export default function Page() {
    return <HomePage />;
}
