import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell } from './AppShell';

const meta = {
  title: 'Wireframes/App Shell',
  component: AppShell,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppShell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ProjectBoard: Story = {};
export const EmptyBoard: Story = { render: () => <AppShell empty /> };
export const FirstRunChecklist: Story = { render: () => <AppShell firstRun /> };
