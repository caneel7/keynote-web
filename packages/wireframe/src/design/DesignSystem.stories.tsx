import type { Meta, StoryObj } from '@storybook/react-vite';
import { Themed } from './theme';
import { ThemedBoard } from './ThemedBoard';

const meta = {
  title: 'Keynote/App — Board',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Dark: Story = {
  render: () => (
    <Themed mode="dark">
      <ThemedBoard />
    </Themed>
  ),
};

export const Light: Story = {
  render: () => (
    <Themed mode="light">
      <ThemedBoard />
    </Themed>
  ),
};

export const EmptyBoard: Story = {
  render: () => (
    <Themed mode="light">
      <ThemedBoard variant="empty" />
    </Themed>
  ),
};

export const FirstRunChecklist: Story = {
  render: () => (
    <Themed mode="light">
      <ThemedBoard variant="firstRun" />
    </Themed>
  ),
};
