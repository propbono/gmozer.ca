import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Header } from "@/components/header";

export default async function PlainLayout({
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
			{children}
		</>
	);
}
