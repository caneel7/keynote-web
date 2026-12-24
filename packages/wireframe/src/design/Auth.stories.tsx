import type { Meta, StoryObj } from '@storybook/react-vite';
import { Login, Register, ForgotPassword, ResetPassword, VerifyEmail } from './AuthMono';

const meta = {
  title: 'Keynote/Auth',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const LogIn: Story = { render: () => <Login mode="light" /> };
export const LogInDark: Story = { render: () => <Login mode="dark" /> };
export const LogInError: Story = { render: () => <Login mode="light" error /> };
export const CreateAccount: Story = { render: () => <Register mode="light" /> };
export const CreateAccountError: Story = { render: () => <Register mode="light" error /> };
export const ForgotPasswordRequest: Story = { render: () => <ForgotPassword mode="light" /> };
export const ForgotPasswordSent: Story = { render: () => <ForgotPassword mode="light" sent /> };
export const ResetNewPassword: Story = { render: () => <ResetPassword mode="light" /> };
export const VerifyEmailCheckInbox: Story = { render: () => <VerifyEmail mode="light" /> };
export const VerifyEmailVerified: Story = { render: () => <VerifyEmail mode="light" verified /> };
