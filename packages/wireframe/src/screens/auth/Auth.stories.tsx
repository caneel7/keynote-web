import type { Meta, StoryObj } from '@storybook/react-vite';
import { Login, Register, ForgotPassword, ResetPassword, VerifyEmail } from './AuthScreens';

const meta = {
  title: 'Wireframes/Auth',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const LogIn: Story = { render: () => <Login /> };
export const LogInError: Story = { render: () => <Login error /> };
export const CreateAccount: Story = { render: () => <Register /> };
export const CreateAccountError: Story = { render: () => <Register error /> };
export const ForgotPasswordRequest: Story = { render: () => <ForgotPassword /> };
export const ForgotPasswordSent: Story = { render: () => <ForgotPassword sent /> };
export const ResetNewPassword: Story = { render: () => <ResetPassword /> };
export const VerifyEmailCheckInbox: Story = { render: () => <VerifyEmail /> };
export const VerifyEmailVerified: Story = { render: () => <VerifyEmail verified /> };
