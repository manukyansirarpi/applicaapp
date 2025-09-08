import { ComponentProps } from "react";

/** Primary UI component for user interaction */
export const Button = ({ children }: ComponentProps<"button">) => {
  return (
    <button className="w-xs h-12 border border-border rounded-sm bg-foreground text-normal">
      I am text
    </button>
  );
};
