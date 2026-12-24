import { describe, expect, it } from "vitest";
import { sortProjectsByDateDesc } from "./projects";

describe("sortProjectsByDateDesc", () => {
	it("orders projects newest first by ISO datetime", () => {
		const sorted = sortProjectsByDateDesc([
			{ title: "Old", date: "2024-01-01T12:00:00Z" },
			{ title: "Newest", date: "2026-12-24T12:00:00Z" },
			{ title: "Middle", date: "2025-06-15T12:00:00Z" },
		]);

		expect(sorted.map((project) => project.title)).toEqual([
			"Newest",
			"Middle",
			"Old",
		]);
	});

	it("orders same-day projects by time", () => {
		const sorted = sortProjectsByDateDesc([
			{ title: "Morning", date: "2026-12-24T08:00:00Z" },
			{ title: "Evening", date: "2026-12-24T20:30:00Z" },
			{ title: "Noon", date: "2026-12-24T12:00:00Z" },
		]);

		expect(sorted.map((project) => project.title)).toEqual([
			"Evening",
			"Noon",
			"Morning",
		]);
	});

	it("compares timestamps across timezone offsets", () => {
		const sorted = sortProjectsByDateDesc([
			// 09:00 UTC
			{ title: "Earlier", date: "2026-12-24T04:00:00-05:00" },
			// 11:00 UTC
			{ title: "Later", date: "2026-12-24T13:00:00+02:00" },
		]);

		expect(sorted.map((project) => project.title)).toEqual([
			"Later",
			"Earlier",
		]);
	});

	it("accepts date-only values as a fallback (midnight UTC)", () => {
		const sorted = sortProjectsByDateDesc([
			{ title: "Day only", date: "2026-12-24" },
			{ title: "Same day later", date: "2026-12-24T12:00:00Z" },
			{ title: "Previous day", date: "2026-12-23T23:59:59Z" },
		]);

		expect(sorted.map((project) => project.title)).toEqual([
			"Same day later",
			"Day only",
			"Previous day",
		]);
	});

	it("moves an edited date to the right position", () => {
		const projects = [
			{ title: "Gemprint", date: "2026-12-24T12:00:00Z" },
			{ title: "Archdrill", date: "2026-11-15T12:00:00Z" },
		];

		expect(
			sortProjectsByDateDesc(projects).map((project) => project.title),
		).toEqual(["Gemprint", "Archdrill"]);

		const reordered = projects.map((project) =>
			project.title === "Archdrill"
				? { ...project, date: "2027-01-01T12:00:00Z" }
				: project,
		);

		expect(
			sortProjectsByDateDesc(reordered).map((project) => project.title),
		).toEqual(["Archdrill", "Gemprint"]);
	});

	it("treats calendar-impossible dates as invalid", () => {
		const sorted = sortProjectsByDateDesc([
			{ title: "Rolled over", date: "2026-02-30" },
			{ title: "Rolled over datetime", date: "2026-02-30T12:00:00Z" },
			{ title: "Dated", date: "2026-01-01T12:00:00Z" },
		]);

		expect(sorted.map((project) => project.title)).toEqual([
			"Dated",
			"Rolled over",
			"Rolled over datetime",
		]);
	});

	it("treats out-of-range times as invalid", () => {
		const sorted = sortProjectsByDateDesc([
			{ title: "Bad hour", date: "2026-12-24T24:00:00Z" },
			{ title: "Bad minute", date: "2026-12-24T12:60:00Z" },
			{ title: "Dated", date: "2026-01-01T12:00:00Z" },
		]);

		expect(sorted.map((project) => project.title)).toEqual([
			"Dated",
			"Bad hour",
			"Bad minute",
		]);
	});

	it("keeps a deterministic tie-break when timestamps are equal", () => {
		const sorted = sortProjectsByDateDesc([
			{ title: "First", date: "2026-12-24T12:00:00Z" },
			{ title: "Second", date: "2026-12-24T12:00:00Z" },
			{ title: "Third", date: "2026-12-24T12:00:00Z" },
		]);

		expect(sorted.map((project) => project.title)).toEqual([
			"First",
			"Second",
			"Third",
		]);
	});

	it("places missing or invalid dates last, preserving original order", () => {
		const sorted = sortProjectsByDateDesc([
			{ title: "No date" },
			{ title: "Invalid", date: "not-a-date" },
			{ title: "Dated", date: "2026-01-01T12:00:00Z" },
			{ title: "Also no date" },
		]);

		expect(sorted.map((project) => project.title)).toEqual([
			"Dated",
			"No date",
			"Invalid",
			"Also no date",
		]);
	});
});
