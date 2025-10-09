import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Header from "./Header";

vi.mock("../ThemeToggle/ThemeToggle", () => ({
  default: () => <div data-testid="theme-toggle" />,
}));

afterEach(() => {
  cleanup();
});

test("renders site branding and home link", () => {
  render(<Header />);

  screen.getByRole("banner");
  screen.getByText("Applica");
  screen.getByText("APP");

  const homeLink = screen.getByRole("link", { name: /Applica\s*APP/ });
  expect(homeLink).toHaveAttribute("href", "/");
});

test("renders ThemeToggle in the header actions", () => {
  render(<Header />);
  screen.getByTestId("theme-toggle");
});
