import { createPageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import ComparePageClient from "@/components/compare/compare-page-client";

export default function ComparePage() {
	return (
		<Suspense fallback={null}>
			<ComparePageClient />
		</Suspense>
	);
}


export const metadata = createPageMetadata(
	"Compare",
	"Compare drivers side by side across multiple F1 game versions and rating categories."
);
