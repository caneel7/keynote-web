import type { Meta, StoryObj } from '@storybook/react-vite';
import { Step1Organization, Step2Project, Step3Invite } from './OnboardingMono';

const meta = {
  title: 'Keynote/Onboarding',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Step1Org: Story = { render: () => <Step1Organization mode="light" /> };
export const Step2Proj: Story = { render: () => <Step2Project mode="light" /> };
export const Step3InviteTeam: Story = { render: () => <Step3Invite mode="light" /> };
export const Step1OrgDark: Story = { render: () => <Step1Organization mode="dark" /> };
