import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextArea } from "./TextArea";

const meta = {
  title: "Components/TextArea",
  component: TextArea,
  tags: ["autodocs"],
} satisfies Meta<typeof TextArea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: "bio",
    label: "Professional Summary",
    placeholder:
      "Write a compelling summary that showcases your expertise and career goals...",
    helperText:
      "Maximum 500 characters. Write 2-3 sentences that highlight your key strengths.",
    maxLength: 500,
    rows: 6,
  },
};

export const WithLabel: Story = {
  args: {
    id: "description",
    label: "Project Description",
    placeholder: "Describe your project in detail...",
    helperText:
      "Provide a clear description of what you built and the technologies used.",
    maxLength: 1000,
    rows: 4,
  },
};

export const Required: Story = {
  args: {
    id: "required",
    label: "Cover Letter",
    placeholder: "Write your cover letter here...",
    helperText: "This field is required for your application.",
    required: true,
    rows: 8,
  },
};

export const WithError: Story = {
  args: {
    id: "error",
    label: "Bio",
    placeholder: "Enter your bio",
    error: "Bio must be at least 50 characters long",
    helperText: "This will be shown if there's no error",
    rows: 4,
  },
};

export const Ghost: Story = {
  args: {
    id: "ghost",
    label: "Notes",
    placeholder: "Add any additional notes...",
    variant: "ghost",
    rows: 3,
  },
};

export const Disabled: Story = {
  args: {
    id: "disabled",
    label: "Disabled Field",
    placeholder: "This field is disabled",
    helperText: "This field cannot be edited",
    disabled: true,
    rows: 4,
  },
};

export const LongText: Story = {
  args: {
    id: "long",
    label: "Detailed Description",
    placeholder: "Provide a detailed description...",
    helperText: "No character limit for this field",
    rows: 10,
  },
};
