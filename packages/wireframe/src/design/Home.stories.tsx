import type { Meta, StoryObj } from '@storybook/react-vite';
import { Home } from './HomeMono';

const meta = {
  title: 'Keynote/App — Home',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Light: Story = { render: () => <Home mode="light" /> };
export const Dark: Story = { render: () => <Home mode="dark" /> };
export const EmptyNoProjects: Story = { render: () => <Home mode="light" empty /> };
