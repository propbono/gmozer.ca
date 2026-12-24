import { describe, expect, it } from "vitest";
import { PROJECT_KEYS } from "@/constants/main";
import { sortProjectsByDateDesc } from "@/lib/projects";
import en from "../messages/en.json";
import pl from "../messages/pl.json";

describe("Farah Freight Group link fix", () => {
	it("uses the Vercel deployment URL in English locale", () => {
		const project = en.work.projects.project2;
		expect(project.liveLink).toBe("https://prod-farahfg.vercel.app/");
	});

	it("uses the Vercel deployment URL in Polish locale", () => {
		const project = pl.work.projects.project2;
		expect(project.liveLink).toBe("https://prod-farahfg.vercel.app/");
	});

	it("does not reference the broken farahfg.com domain", () => {
		const allLinks = Object.values(en.work.projects).map(
			(p) => (p as { liveLink?: string }).liveLink,
		);
		expect(allLinks).not.toContain("https://farahfg.com/");
	});
});

describe("Reordered portfolio projects", () => {
	const projectChecks = {
		project1: {
			titleEn: "Archdrill",
			titlePl: "Archdrill",
			image: "/work/archdrill.avif",
			liveLink: "https://archdrill.com",
			githubLink: "",
		},
		project3: {
			titleEn: "Gemprint",
			titlePl: "Gemprint",
			image: "/work/gemprint.avif",
			liveLink: "https://gemprint.ca/",
			githubLink: "https://github.com/propbono/gemprint.ca",
		},
		project4: {
			titleEn: "Gabeyre Global Inc",
			titlePl: "Gabeyre Global Inc",
			image: "/work/gabeyreglobal.avif",
			liveLink: "https://gabeyreglobal.com/",
			githubLink: "https://github.com/propbono/gabeyreglobal.ca",
		},
		project7: {
			titleEn: "Vault Onboarding",
			titlePl: "Vault Onboarding",
			image: "/work/vault-onboarding.avif",
			liveLink: "https://vault-onboarding-self.vercel.app/",
			githubLink: "https://github.com/propbono/vault-onboarding",
		},
		project9: {
			titleEn: "PSL Group Quiz",
			titlePl: "PSL Group Quiz",
			image: "/work/psl-quiz.avif",
			liveLink: "https://psl-quiz.vercel.app/",
			githubLink: "https://github.com/propbono/PSLGroup-Test",
		},
	};

	for (const [key, expected] of Object.entries(projectChecks)) {
		it(`${key} exists in English locale with correct data`, () => {
			const project = en.work.projects[key as keyof typeof en.work.projects];
			expect(project).toBeDefined();
			expect(project.title).toBe(expected.titleEn);
			expect(project.image).toBe(expected.image);
			expect((project as { liveLink?: string }).liveLink).toBe(
				expected.liveLink,
			);
			expect(project.githubLink).toBe(expected.githubLink);
			expect(project.category).toBeTruthy();
			expect(project.description).toBeTruthy();
			expect(project.stack).toBeInstanceOf(Array);
		});

		it(`${key} exists in Polish locale with correct data`, () => {
			const project = pl.work.projects[key as keyof typeof pl.work.projects];
			expect(project).toBeDefined();
			expect(project.title).toBe(expected.titlePl);
			expect(project.image).toBe(expected.image);
			expect((project as { liveLink?: string }).liveLink).toBe(
				expected.liveLink,
			);
			expect(project.githubLink).toBe(expected.githubLink);
			expect(project.category).toBeTruthy();
			expect(project.description).toBeTruthy();
			expect(project.stack).toBeInstanceOf(Array);
		});
	}

	it("project11 (Prime Sequence Filter) exists in both locales with no liveLink", () => {
		const enProj = en.work.projects.project11;
		const plProj = pl.work.projects.project11;
		expect(enProj).toBeDefined();
		expect(enProj.title).toBe("Prime Sequence Filter");
		expect((enProj as { liveLink?: string }).liveLink).toBeUndefined();
		expect(enProj.githubLink).toBe(
			"https://github.com/propbono/swm-interview-2024",
		);
		expect(plProj).toBeDefined();
		expect(plProj.title).toBe("Filtr Sekwencji Liczb Pierwszych");
		expect((plProj as { liveLink?: string }).liveLink).toBeUndefined();
	});
});

describe("PROJECT_KEYS constant", () => {
	it("includes all 11 project keys in order", () => {
		expect(PROJECT_KEYS).toEqual([
			"project1",
			"project2",
			"project3",
			"project4",
			"project5",
			"project6",
			"project7",
			"project8",
			"project9",
			"project10",
			"project11",
		]);
	});

	it("has matching keys in English locale", () => {
		const localeKeys = Object.keys(en.work.projects);
		for (const key of PROJECT_KEYS) {
			expect(localeKeys).toContain(key);
		}
	});

	it("has matching keys in Polish locale", () => {
		const localeKeys = Object.keys(pl.work.projects);
		for (const key of PROJECT_KEYS) {
			expect(localeKeys).toContain(key);
		}
	});
});

describe("Gemprint project update", () => {
	const enGemprint = en.work.projects.project3;
	const plGemprint = pl.work.projects.project3;

	it("describes the current e-commerce print shop, not the old company site", () => {
		expect(enGemprint.description).not.toMatch(/NextAuth|adding Dashboard/i);
		expect(enGemprint.description).toMatch(/e-commerce/i);
		expect(enGemprint.description).toMatch(/order-management/i);
		expect(plGemprint.description).not.toMatch(
			/NextAuth|panel do zarządzania/i,
		);
		expect(plGemprint.description).toMatch(/sklep internetowy/i);
	});

	it("lists the real Gemprint stack in both locales", () => {
		for (const project of [enGemprint, plGemprint]) {
			expect(project.stack).toEqual(
				expect.arrayContaining([
					"Next.js",
					"Payload CMS",
					"PostgreSQL",
					"TypeScript",
					"Stripe",
					"Interac e-Transfer",
					"Wave",
				]),
			);
			expect(project.stack).not.toContain("Prisma");
		}
	});
});

describe("Date-based project ordering", () => {
	const isoDateTime = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

	it("every project has the same valid ISO datetime in both locales", () => {
		for (const key of PROJECT_KEYS) {
			const enProject = en.work.projects[key] as { date?: string };
			const plProject = pl.work.projects[key] as { date?: string };

			expect(enProject.date, `${key} en date`).toMatch(isoDateTime);
			expect(plProject.date, `${key} pl date`).toBe(enProject.date);
			expect(Number.isNaN(Date.parse(enProject.date ?? ""))).toBe(false);
		}
	});

	it("orders same-day projects by time", () => {
		const sorted = sortProjectsByDateDesc([
			{ title: "Morning", date: "2026-12-24T08:00:00Z" },
			{ title: "Evening", date: "2026-12-24T20:00:00Z" },
			{ title: "Noon", date: "2026-12-24T12:00:00Z" },
		]);

		expect(sorted.map((project) => project.title)).toEqual([
			"Evening",
			"Noon",
			"Morning",
		]);
	});

	it("sorts Gemprint first in both locales", () => {
		for (const messages of [en, pl]) {
			const sorted = sortProjectsByDateDesc(
				PROJECT_KEYS.map((key) => ({
					key,
					...messages.work.projects[key],
				})),
			);

			expect(sorted[0]?.key).toBe("project3");
			expect(sorted[0]?.title).toBe("Gemprint");
		}
	});

	it("renders the same project order for both locales", () => {
		const orderFor = (messages: typeof en | typeof pl) =>
			sortProjectsByDateDesc(
				PROJECT_KEYS.map((key) => ({
					key,
					...messages.work.projects[key],
				})),
			).map((project) => project.key);

		expect(orderFor(en)).toEqual(orderFor(pl));
	});
});
