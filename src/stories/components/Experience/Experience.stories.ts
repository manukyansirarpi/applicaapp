import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Experience } from "./Experience";

const meta = {
  title: "Components/Experience",
  component: Experience,
  tags: ["autodocs"],
} satisfies Meta<typeof Experience>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Senior Software Enginier",
    organization: "Education First",
    description:
      "Led development of a Digital Classroom App from scratch, maintained codebase quality, and mentored junior developers. Implemented modern React patterns and improved application performance by 40%.",
    date: "12.05.2005-01.09-2009",
  },
};
