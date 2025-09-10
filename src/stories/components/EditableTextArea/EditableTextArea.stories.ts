import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EditableTextArea } from "./EditableTextArea";

const meta = {
  title: "Components/EditableTextArea",
  component: EditableTextArea,
  args: {
    value: "Senior Software Enginier",
    id: "TextArea-id",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof EditableTextArea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: `Led development of microservices architecture serving 1M+ users
Mentored 5 junior developers and conducted code reviews
Improved application performance by 40% through optimization
Mentored 5 junior developers and conducted code reviews
Improved application performance by 40% through optimization
Implemented CI/CD pipelines reducing deployment time by 60%`,
  },
};
