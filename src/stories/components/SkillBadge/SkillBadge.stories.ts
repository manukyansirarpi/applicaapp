import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SkillBadge } from "./SkillBadge";

const meta = {
  title: "Components/SkillBadge",
  component: SkillBadge,
  args: {
    label: "Badge",
  },
} satisfies Meta<typeof SkillBadge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onRemove: () => console.log("Badge removed!"),
  },
};
