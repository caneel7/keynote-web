import type { Meta, StoryObj } from '@storybook/react-vite';
import { OnboardingSplit } from './OnboardingSplit';

const meta = {
  title: 'Wireframes/Onboarding',
  component: OnboardingSplit,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof OnboardingSplit>;

export default meta;
type Story = StoryObj<typeof OnboardingSplit>;

export const Step1Organization: Story = { render: () => <OnboardingSplit step={1} /> };
export const Step2Project: Story = { render: () => <OnboardingSplit step={2} /> };
export const Step3Invite: Story = { render: () => <OnboardingSplit step={3} /> };
