import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EducationStory } from "./EducationStory";

const meta = {
  title: "Components/Education",
  component: EducationStory,
} satisfies Meta<typeof EducationStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: "education-id",
    title: "Bachelor of Computer science",
    university: "Yerevan State University",
    date: "12.05.2005-01.09-2009",
    update: () => {},
    remove: () => {},
  },
};
