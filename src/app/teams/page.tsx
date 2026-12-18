import { createPageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import TeamsPageClient from "@/components/teams/teams-page-client";

export default function TeamsPage() {
	return (
		<Suspense fallback={null}>
			<TeamsPageClient />
		</Suspense>
	);
}


export const metadata = createPageMetadata(
	"Teams",
	"View the current and historical Formula One team ratings across every game release and update."
);
