import type { Meta, StoryObj } from "@storybook/react-vite";

const Welcome = () => <p>Welcome to the skeleton design system!</p>;

const meta = {
  title: "Welcome",
  component: Welcome,
} satisfies Meta<typeof Welcome>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
