import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./Input";
import { Mail } from "lucide-react";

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
    helperText: "Include country code",
  },
};

export const WithLeftIcon: Story = {
  args: {
    id: "left-icon",
    label: "Email",
    placeholder: "Enter your email",
    leftIcon: <Mail size={18} />,
    helperText: "We'll never share your email",
  },
};
