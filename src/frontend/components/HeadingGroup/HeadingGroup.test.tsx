import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import HeadingGroup from "./HeadingGroup";

afterEach(() => {
  cleanup();
});

test("HeadingGroup", () => {
  const props = {
    title: "Personal Information",
    subtitle: "Your basic details and contact information",
  };

  render(<HeadingGroup {...props} />);
  expect(
    screen.getByRole("heading", { level: 1, name: props.title })
  ).toBeDefined();
});

test("renders subtitle when provided", () => {
  const title = "Section Title";
  const subtitle = "Helpful context";

  render(<HeadingGroup title={title} subtitle={subtitle} />);

  expect(screen.getByTestId("title")).toHaveTextContent(title);
  expect(screen.getByTestId("subtitle")).toHaveTextContent(subtitle);
});

test("does not render subtitle when omitted or empty", () => {
  const title = "Only Title";

  const { rerender } = render(<HeadingGroup title={title} />);
  expect(screen.getByTestId("title")).toHaveTextContent(title);
  expect(screen.queryByTestId("subtitle")).toBeNull();

  rerender(<HeadingGroup title={title} subtitle="" />);
  expect(screen.queryByTestId("subtitle")).toBeNull();
});

test("merges className and base classes on wrapper", () => {
  render(
    <HeadingGroup
      title="Styled"
      className="custom-class another-class"
      data-testid="group"
    />
  );

  const wrapper = screen.getByTestId("group");
  expect(wrapper.className).toContain("w-full");
  expect(wrapper.className).toContain("space-y-2");
  expect(wrapper.className).toContain("mb-10");
  expect(wrapper.className).toContain("custom-class");
  expect(wrapper.className).toContain("another-class");
});

test("spreads additional div props and handles events", () => {
  const handleClick = vi.fn();
  render(
    <HeadingGroup
      title="Clickable"
      id="heading-group-id"
      onClick={handleClick}
      data-testid="group"
    />
  );

  const wrapper = screen.getByTestId("group");
  expect(wrapper).toHaveAttribute("id", "heading-group-id");

  fireEvent.click(wrapper);
  expect(handleClick).toHaveBeenCalledTimes(1);
});

test("applies expected classes to title heading", () => {
  render(<HeadingGroup title="Classes Check" />);

  const title = screen.getByTestId("title");
  expect(title).toHaveClass("text-section");
  expect(title).toHaveClass("sm:text-subheading");
  expect(title).toHaveClass("text-gray-950");
  expect(title).toHaveClass("tracking-tight");
});

test("applies expected classes to subtitle when provided", () => {
  render(<HeadingGroup title="T" subtitle="S" />);

  const subtitle = screen.getByTestId("subtitle");
  expect(subtitle).toHaveClass("text-meta");
  expect(subtitle).toHaveClass("text-gray-600");
  expect(subtitle).toHaveClass("leading-relaxed");
});

test("forwards arbitrary DOM attributes to wrapper", () => {
  render(
    <HeadingGroup
      title="Attrs"
      role="region"
      aria-label="heading group"
      data-testid="group"
    />
  );

  const wrapper = screen.getByTestId("group");
  expect(wrapper).toHaveAttribute("role", "region");
  expect(wrapper).toHaveAttribute("aria-label", "heading group");
});
