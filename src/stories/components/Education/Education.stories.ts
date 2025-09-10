import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Education } from "./Education";

const meta = {
  title: "Components/Education",
  component: Education,
} satisfies Meta<typeof Education>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Bachelor of Computer science",
    university: "Yerevan State University",
    date: "12.05.2005-01.09-2009",
  },
};
