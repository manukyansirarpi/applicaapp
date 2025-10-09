import { Meta, StoryObj } from "@storybook/nextjs-vite";
// import { expect } from "storybook/test";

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
  },
};

export const Required: Story = {
  args: {
    id: "required",
    label: "Cover Letter",
    placeholder: "Write your cover letter here...",
    helperText: "This field is required for your application.",
    required: true,
  },
};

export const WithError: Story = {
  args: {
    id: "error",
    label: "Bio",
    placeholder: "Enter your bio",
    error: "Bio must be at least 50 characters long",
    helperText: "This will be shown if there's no error",
  },
};

export const Ghost: Story = {
  args: {
    id: "ghost",
    label: "Notes",
    placeholder: "Add any additional notes...",
    variant: "ghost",
  },
};

export const Disabled: Story = {
  args: {
    id: "disabled",
    label: "Disabled Field",
    placeholder: "This field is disabled",
    helperText: "This field cannot be edited",
    disabled: true,
  },
  // play: async ({ canvas, userEvent }) => {
  //   const textArea = canvas.getByRole("textbox");

  //   expect(textArea).toBeDisabled();
  //   await userEvent.type(textArea, "Hello, World!");
  //   expect(textArea).toHaveValue("");
  // },
};

export const LongText: Story = {
  args: {
    id: "long",
    label: "Detailed Description",
    placeholder: "Provide a detailed description...",
    helperText: "No character limit for this field",
  },
};

export const LengthTooLong: Story = {
  args: {
    id: "bio",
    maxLength: 140,
  },

  // play: async ({ canvas, userEvent }) => {
  //   const textArea = canvas.getByRole("textbox");
  //   const inputValue = "Y" + "o".repeat(140) + "!";

  //   await userEvent.type(textArea, inputValue);
  //   // expect(textArea).toHaveClass("ring-danger-500");
  // },
};
