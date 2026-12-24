export type DatedProject = {
	/**
	 * ISO datetime (e.g. `2026-12-24T12:00:00Z`). A date-only string
	 * (`YYYY-MM-DD`) is accepted as a fallback and treated as midnight UTC.
	 * Edit in messages/*.json to reorder the showcase.
	 */
	date?: string;
};

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const ISO_DATETIME_PATTERN =
	/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|[+-]\d{2}:\d{2})$/;

function buildUtcTimestamp(
	year: number,
	month: number,
	day: number,
	hour = 0,
	minute = 0,
	second = 0,
	millisecond = 0,
): number | null {
	if (
		month < 1 ||
		month > 12 ||
		day < 1 ||
		day > 31 ||
		hour > 23 ||
		minute > 59 ||
		second > 59
	) {
		return null;
	}

	const parsed = new Date(0);
	parsed.setUTCFullYear(year, month - 1, day);
	parsed.setUTCHours(hour, minute, second, millisecond);
	if (
		parsed.getUTCFullYear() !== year ||
		parsed.getUTCMonth() !== month - 1 ||
		parsed.getUTCDate() !== day
	) {
		return null;
	}

	return parsed.getTime();
}

function parseProjectDate(date?: string): number | null {
	if (!date) {
		return null;
	}

	const datetimeMatch = ISO_DATETIME_PATTERN.exec(date);
	if (datetimeMatch) {
		const [, year, month, day, hour, minute, second, fraction, zone] =
			datetimeMatch;
		const millisecond = fraction ? Number(fraction.padEnd(3, "0")) : 0;

		let offsetMinutes = 0;
		if (zone !== "Z") {
			const sign = zone.startsWith("-") ? -1 : 1;
			const [offsetHours, offsetMinutesPart] = zone.slice(1).split(":");
			const hours = Number(offsetHours);
			const minutes = Number(offsetMinutesPart);
			if (hours > 23 || minutes > 59) {
				return null;
			}
			offsetMinutes = sign * (hours * 60 + minutes);
		}

		const timestamp = buildUtcTimestamp(
			Number(year),
			Number(month),
			Number(day),
			Number(hour),
			Number(minute),
			second ? Number(second) : 0,
			millisecond,
		);
		if (timestamp === null) {
			return null;
		}

		return timestamp - offsetMinutes * 60_000;
	}

	const dateOnlyMatch = ISO_DATE_PATTERN.exec(date);
	if (dateOnlyMatch) {
		const [, year, month, day] = dateOnlyMatch;
		return buildUtcTimestamp(Number(year), Number(month), Number(day));
	}

	return null;
}

/**
 * Sort projects by their editable `date` field (ISO datetime such as
 * `2026-12-24T12:00:00Z`, newest first). Date-only values (`YYYY-MM-DD`) are
 * accepted and treated as midnight UTC.
 *
 * Editing a project's `date` in `messages/en.json` and `messages/pl.json`
 * moves it in the showcase; distinct times let same-day entries be ordered.
 * Entries with a missing or invalid date keep their original relative order
 * and are placed after dated entries, which keeps the result deterministic.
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
