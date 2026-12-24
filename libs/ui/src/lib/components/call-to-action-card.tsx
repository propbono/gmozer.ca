import type { ReactNode } from "react";
import { Card, CardContent } from "../ui/card";

export type CallToActionCardProps = {
	id?: string;
	title: string;
	description: string;
	action: ReactNode;
};

export const CallToActionCard = ({
	id,
	title,
	description,
	action,
}: CallToActionCardProps) => {
	return (
		<Card className="bg-gradient-to-r from-primary-foreground to-slate-200 border-0 dark:border-l-4 dark:border-l-primary dark:from-[#0b3b3a] dark:to-[#0f172a]">
			<CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
				<div className="space-y-4 text-center md:text-left">
					<h2 id={id} className="text-2xl md:text-3xl font-bold tracking-tight">
						{title}
					</h2>
					<p className="text-foreground/80">{description}</p>
				</div>
				{action}
			</CardContent>
		</Card>
	);
};
