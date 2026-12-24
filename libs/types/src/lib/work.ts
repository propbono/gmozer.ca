export type Project = {
	title: string;
	/** ISO date (YYYY-MM-DD) used to order projects, newest first. */
	date?: string;
	category: string;
	description: string;
	liveLink?: string;
	githubLink: string;
	stack: string[];
	image?: string;
};
