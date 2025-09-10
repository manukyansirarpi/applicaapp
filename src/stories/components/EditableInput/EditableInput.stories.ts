import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EditableInput } from "./EditableInput";

const meta = {
  title: "Components/EditableInput",
  component: EditableInput,
  args: {
    value: "Senior Software Enginier",
    id: "Input-id",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof EditableInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Small: Story = {
  args: {
    size: "sm",
  },
};

export const Body: Story = {
  args: {
    size: "md",
  },
};

export const Heading: Story = {
  args: {
    size: "lg",
  },
};
