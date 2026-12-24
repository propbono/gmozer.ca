export type DatedProject = {
	/** ISO date (YYYY-MM-DD). Edit in messages/*.json to reorder the showcase. */
	date?: string;
};

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function parseProjectDate(date?: string): number | null {
	if (!date || !ISO_DATE_PATTERN.test(date)) {
		return null;
	}

	const [year, month, day] = date.split("-").map(Number);
	const parsed = new Date(Date.UTC(year, month - 1, day));
	if (
		parsed.getUTCFullYear() !== year ||
		parsed.getUTCMonth() !== month - 1 ||
		parsed.getUTCDate() !== day
	) {
		return null;
	}

	return parsed.getTime();
}

/**
 * Sort projects by their editable `date` field (ISO YYYY-MM-DD), newest first.
 *
 * Editing a project's `date` in `messages/en.json` and `messages/pl.json`
 * moves it in the showcase. Entries with a missing or invalid date keep their
 * original relative order and are placed after dated entries, which keeps the
 * result deterministic.
 */
export function sortProjectsByDateDesc<T extends DatedProject>(
	projects: readonly T[],
): T[] {
	return projects
		.map((project, index) => ({
			project,
			index,
			timestamp: parseProjectDate(project.date),
		}))
		.sort((a, b) => {
			const aTime = a.timestamp;
			const bTime = b.timestamp;

			if (aTime !== null && bTime !== null && aTime !== bTime) {
				return bTime - aTime;
			}

			if ((aTime !== null) !== (bTime !== null)) {
				return aTime !== null ? -1 : 1;
			}

			return a.index - b.index;
		})
		.map(({ project }) => project);
}
