import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ExperienceStory } from "./ExperienceStory";

const meta = {
  title: "Components/Experience",
  component: ExperienceStory,
  tags: ["autodocs"],
} satisfies Meta<typeof ExperienceStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: "experience-id",
    title: "Senior Software Enginier",
    organization: "Education First",
    description:
      "Led development of a Digital Classroom App from scratch, maintained codebase quality, and mentored junior developers. ",
    date: "12.05.2005-01.09-2009",
    update: () => {},
    remove: () => {},
  },
};
