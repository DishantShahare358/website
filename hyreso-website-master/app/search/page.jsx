import { Suspense } from "react";
import SearchPage from "./Search";

export const metadata = {
    title: "Search Jobs | Hyreso",
    description: "Find your perfect job match with Hyreso's AI-powered job search. Filter by role, experience, and salary to find your ideal position.",
    keywords: "job search, find jobs, career opportunities, job listings, employment search",
};

export default function Page() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchPage />
        </Suspense>
    );
}