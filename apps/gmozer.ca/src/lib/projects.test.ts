import { describe, expect, it } from "vitest";
import { sortProjectsByDateDesc } from "./projects";

describe("sortProjectsByDateDesc", () => {
	it("orders projects newest first by ISO date", () => {
		const sorted = sortProjectsByDateDesc([
			{ title: "Old", date: "2024-01-01" },
			{ title: "Newest", date: "2026-12-24" },
			{ title: "Middle", date: "2025-06-15" },
		]);

		expect(sorted.map((project) => project.title)).toEqual([
			"Newest",
			"Middle",
			"Old",
		]);
	});

	it("moves an edited date to the right position", () => {
		const projects = [
			{ title: "Gemprint", date: "2026-12-24" },
			{ title: "Archdrill", date: "2026-11-15" },
		];

		expect(
			sortProjectsByDateDesc(projects).map((project) => project.title),
		).toEqual(["Gemprint", "Archdrill"]);

		const reordered = projects.map((project) =>
			project.title === "Archdrill"
				? { ...project, date: "2027-01-01" }
				: project,
		);

		expect(
			sortProjectsByDateDesc(reordered).map((project) => project.title),
		).toEqual(["Archdrill", "Gemprint"]);
	});

	it("treats calendar-impossible dates as invalid", () => {
		const sorted = sortProjectsByDateDesc([
			{ title: "Rolled over", date: "2026-02-30" },
			{ title: "Dated", date: "2026-01-01" },
		]);

		expect(sorted.map((project) => project.title)).toEqual([
			"Dated",
			"Rolled over",
		]);
	});

	it("places missing or invalid dates last, preserving original order", () => {
		const sorted = sortProjectsByDateDesc([
			{ title: "No date" },
			{ title: "Invalid", date: "not-a-date" },
			{ title: "Dated", date: "2026-01-01" },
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
