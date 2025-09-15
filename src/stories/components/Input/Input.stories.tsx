import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./Input";
import { Mail, Search } from "lucide-react";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    id: "default",
    label: "First Name",
    placeholder: "Enter your name",
    helperText: "We'll never share your email with anyone else.",
  },
};

export const Password: Story = {
  args: {
    id: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    helperText: "Must be at least 8 characters",
  },
};

export const Email: Story = {
  args: {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "example@email.com",
    helperText: "We'll send a confirmation email",
  },
};

export const Number: Story = {
  args: {
    id: "number",
    label: "Age",
    type: "number",
    placeholder: "Enter your age",
    min: 18,
    max: 100,
  },
};

export const Tel: Story = {
  args: {
    id: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "+1 (555) 123-4567",
  },
};

export const WithLeftIcon: Story = {
  args: {
    id: "left-icon",
    label: "Email",
    placeholder: "Enter your email",
    leftIcon: <Mail size={18} />,
  },
};
export const WithRightIcon: Story = {
  args: {
    id: "no-label-icon",
    placeholder: "Search...",
    rightIcon: <Search size={18} />,
  },
};

export const Disabled: Story = {
  args: {
    id: "disabled",
    label: "Disabled Field",
    placeholder: "This field is disabled",
    disabled: true,
    helperText: "This field cannot be edited",
  },
};

export const WithError: Story = {
  args: {
    id: "error",
    label: "Email Address",
    placeholder: "Enter your email",
    error: "Please enter a valid email address",
  },
};

export const Required: Story = {
  args: {
    id: "required",
    label: "Full Name",
    placeholder: "Enter your full name",
    required: true,
  },
};

export const Ghost: Story = {
  args: {
    id: "default",
    variant: "ghost",
  },
};
