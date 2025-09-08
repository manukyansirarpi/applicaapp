import { ComponentProps } from "react";

/** Primary UI component for user interaction */
export const Button = ({ children }: ComponentProps<"button">) => {
  return <button>{children}</button>;
};
