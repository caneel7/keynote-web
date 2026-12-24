import type { Meta, StoryObj } from '@storybook/react-vite';
import { HomeScope } from './HomeScope';

const meta = {
  title: 'Wireframes/Home — Scope Tree',
  component: HomeScope,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof HomeScope>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const EmptyNoProjects: Story = { render: () => <HomeScope empty /> };
