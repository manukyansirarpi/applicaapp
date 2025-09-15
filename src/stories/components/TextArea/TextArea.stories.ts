import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextArea } from "./TextArea";

const meta = {
  title: "Components/TextArea",
  component: TextArea,
} satisfies Meta<typeof TextArea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
  args: {
    id: "bio",
    label: "Short Bio",
    placeholder: "Enter your bio",
    helperText: "We'll never share your email with anyone else.",
  },
};

export const Ghost: Story = {
  args: {
    id: "default",
    variant: "ghost",
  },
};
