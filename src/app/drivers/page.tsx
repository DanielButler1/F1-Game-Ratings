import { createPageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import DriversPageClient from "@/components/drivers/drivers-page-client";

export default function DriversPage() {
	return (
		<Suspense fallback={null}>
			<DriversPageClient />
		</Suspense>
	);
}


export const metadata = createPageMetadata(
	"Drivers",
	"Browse driver ratings and compare how every Formula One driver has evolved across the game series."
);
