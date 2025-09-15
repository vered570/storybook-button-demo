import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Example/Button",
  component: Button,
  tags: ["autodocs"],                 // ייצור טאב Docs אוטומטי
  parameters: { layout: "centered" }, // מציב את הכפתור במרכז
  argTypes: {
    label: { control: "text" },
    disabled: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story  = { args: { label: "שמירה" } };
export const Disabled: Story = { args: { label: "לא פעיל", disabled: true } };
