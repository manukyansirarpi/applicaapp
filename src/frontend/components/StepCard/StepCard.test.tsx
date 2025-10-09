import { afterEach, expect, test } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import StepCard from "./StepCard";

afterEach(() => {
  cleanup();
});

test("renders step number, title and description with proper semantics", () => {
  render(
    <ul>
      <StepCard
        step={2}
        title="Create profile"
        description="Fill basic details"
      />
    </ul>
  );

  screen.getByRole("listitem");
  screen.getByRole("heading", { level: 4, name: "Create profile" });
  screen.getByText("Fill basic details");
  screen.getByText("2");
});

test("applies key styling classes on main wrappers", () => {
  render(
    <ul>
      <StepCard step={1} title="Start" description="Begin the journey" />
    </ul>
  );

  const li = screen.getByRole("listitem");
  expect(li.className).toContain("rounded-xl");
  expect(li.className).toContain("border");
  expect(li.className).toContain("bg-card-background");
  expect(li.className).toContain("p-5");
});
