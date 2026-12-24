import { render, screen } from "@testing-library/react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { DesktopNav } from "./desktop-nav";

vi.mock("@/i18n/navigation", () => ({
	Link: ({
		href,
		children,
		...props
	}: {
		href: string;
		children: ReactNode;
	} & AnchorHTMLAttributes<HTMLAnchorElement>) => (
		<a href={href} {...props}>
			{children}
		</a>
	),
}));

const items = [
	{ name: "Home", href: "/" },
	{ name: "Work", href: "/work" },
	{ name: "Contact me", href: "/contact" },
];

describe("DesktopNav", () => {
	it("renders a named primary navigation landmark", () => {
		render(<DesktopNav items={items} pathname="/work" />);

		expect(
			screen.getByRole("navigation", { name: /primary/i }),
		).toBeInTheDocument();
	});

	it("marks the active link with aria-current", () => {
		render(<DesktopNav items={items} pathname="/work" />);

		expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute(
			"aria-current",
			"page",
		);
		expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
			"aria-current",
		);
	});

	it("marks the active contact button link with aria-current", () => {
		render(<DesktopNav items={items} pathname="/contact" />);

		expect(screen.getByRole("link", { name: "Contact me" })).toHaveAttribute(
			"aria-current",
			"page",
		);
	});
});
