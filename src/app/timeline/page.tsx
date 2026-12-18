import { Suspense } from "react";
import TimelinePageClient from "@/components/timeline/timeline-page-client";
export default function TimelinePage() {
	return (
		<Suspense fallback={null}>
			<TimelinePageClient />
		</Suspense>
	);
}
