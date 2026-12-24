import { fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { beforeEach, describe, expect, it, vi } from "vitest";
import messages from "../../../messages/en.json";
import { ThemeSwitch } from "./theme-switch";

const { setTheme, mockState } = vi.hoisted(() => ({
	setTheme: vi.fn(),
	mockState: {
		theme: "system" as string | undefined,
		resolvedTheme: "dark" as string | undefined,
	},
}));

vi.mock("next-themes", () => ({
	useTheme: () => ({
		theme: mockState.theme,
		resolvedTheme: mockState.resolvedTheme,
		setTheme,
	}),
}));

const renderSwitch = () =>
	render(
		<NextIntlClientProvider locale="en" messages={messages}>
			<ThemeSwitch />
		</NextIntlClientProvider>,
	);

describe("ThemeSwitch", () => {
	beforeEach(() => {
		setTheme.mockClear();
		mockState.theme = "system";
		mockState.resolvedTheme = "dark";
	});

	it("toggles to light on first click when OS preference is dark", () => {
		mockState.theme = "system";
		mockState.resolvedTheme = "dark";

		renderSwitch();

		const button = screen.getByRole("button", { name: /toggle theme/i });
		expect(button).toHaveAttribute("aria-pressed", "true");

		fireEvent.click(button);

		expect(setTheme).toHaveBeenCalledTimes(1);
		expect(setTheme).toHaveBeenCalledWith("light");
	});

	it("toggles to dark on first click when resolved theme is light", () => {
		mockState.theme = "system";
		mockState.resolvedTheme = "light";

		renderSwitch();

		const button = screen.getByRole("button", { name: /toggle theme/i });
		expect(button).toHaveAttribute("aria-pressed", "false");

		fireEvent.click(button);

		expect(setTheme).toHaveBeenCalledTimes(1);
		expect(setTheme).toHaveBeenCalledWith("dark");
	});

	it("reflects resolved theme in aria-pressed for explicit light preference", () => {
		mockState.theme = "light";
		mockState.resolvedTheme = "light";

		renderSwitch();

		expect(
			screen.getByRole("button", { name: /toggle theme/i }),
		).toHaveAttribute("aria-pressed", "false");
	});
});
