import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { IconButton } from "./IconButton";

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof IconButton>;

export const Edit: Story = {
  args: {
    variant: "edit",
  },
};

export const Delete: Story = {
  args: {
    variant: "delete",
  },
};
