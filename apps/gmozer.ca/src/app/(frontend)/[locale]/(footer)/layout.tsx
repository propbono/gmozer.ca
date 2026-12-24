import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export default async function FooterLayout({
	children,
}: Readonly<{
	children: ReactNode;
}>) {
	const t = await getTranslations("a11y");

	return (
		<>
			<a
				href="#main"
				className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:ring-2 focus:ring-ring"
			>
				{t("skipToContent")}
			</a>
			<Header />
			<main
				id="main"
				tabIndex={-1}
				className="flex flex-grow flex-col min-h-full gap-8 py-6 md:pt-32"
			>
				{children}
			</main>
			<Footer />
		</>
	);
}
