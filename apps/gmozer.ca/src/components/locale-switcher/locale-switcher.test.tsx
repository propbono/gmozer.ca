import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import messages from "../../../messages/en.json";
import { LocaleSwitcher } from "./locale-switcher";

vi.mock("next/navigation", () => ({
	useParams: () => ({ locale: "en" }),
	usePathname: () => "/en",
	useRouter: () => ({ replace: vi.fn() }),
}));

vi.mock("@/i18n/navigation", () => ({
	usePathname: () => "/",
	useRouter: () => ({ replace: vi.fn() }),
}));

describe("LocaleSwitcher", () => {
	it("gives the language select trigger an accessible name", () => {
		render(
			<NextIntlClientProvider locale="en" messages={messages}>
				<LocaleSwitcher />
			</NextIntlClientProvider>,
		);

		expect(
			screen.getByRole("combobox", { name: /switch the language/i }),
		).toBeInTheDocument();
	});
});
