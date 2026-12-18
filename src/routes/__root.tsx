import {
	createRootRoute,
	HeadContent,
	Outlet,
	Scripts,
} from "@tanstack/react-router";
import "@fontsource/montserrat/latin-400.css";
import "@fontsource/montserrat/latin-500.css";
import "@fontsource/montserrat/latin-600.css";
import "@fontsource/montserrat/latin-700.css";
import "@fontsource/montserrat/latin-800.css";
import "@/app/globals.css";
import { NuqsAdapter } from "nuqs/adapters/tanstack-router";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
		],
		links: [{ rel: "icon", href: "/favicon.ico" }],
	}),
	component: RootLayout,
});
function RootLayout() {
	return (
		<html
			lang="en"

			suppressHydrationWarning
		>
			<head>
				<HeadContent />
			</head>
			<body className="flex min-h-dvh flex-col antialiased">
				<script
					async
					src="https://www.googletagmanager.com/gtag/js?id=G-1RFFEH7Z2B"
				/>
				<script
					dangerouslySetInnerHTML={{
						__html:
							"window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-1RFFEH7Z2B');",
					}}
				/>
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					<NuqsAdapter>
						<Header />
						<div className="flex-1">
							<Outlet />
						</div>
						<Footer />
						<Toaster />
					</NuqsAdapter>
				</ThemeProvider>
				<Scripts />
			</body>
		</html>
	);
}
