import { Mail, CheckCircle2 } from 'lucide-react';
import { Field, Button } from '../../components/wire';
import { AuthLayout } from '../../components/AuthLayout';

function ErrorNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[12px] text-red-700">
      {children}
    </div>
  );
}

function Link({ children }: { children: React.ReactNode }) {
  return <a className="font-semibold text-neutral-800 hover:underline">{children}</a>;
}

export function Login({ error = false }: { error?: boolean }) {
  return (
    <AuthLayout
      slide={0}
      footer={
        <>
          New to Keynote? <Link>Create an account</Link>
        </>
      }
    >
      <h1 className="text-lg font-semibold text-neutral-900">Log in to Keynote</h1>
      <p className="mb-5 mt-1 text-[13px] text-neutral-500">Welcome back.</p>
      {error ? <ErrorNote>Incorrect email or password.</ErrorNote> : null}
      <div className="flex flex-col gap-4">
        <Field label="Email" type="email" placeholder="you@company.com" />
        <Field
          label="Password"
          type="password"
          trailing={<a className="text-[12px] font-medium text-neutral-500 hover:underline">Forgot password?</a>}
        />
        <Button variant="primary" full>
          Log in
        </Button>
      </div>
    </AuthLayout>
  );
}

export function Register({ error = false }: { error?: boolean }) {
  return (
    <AuthLayout
      slide={1}
      footer={
        <>
          Already have an account? <Link>Log in</Link>
        </>
      }
    >
      <h1 className="text-lg font-semibold text-neutral-900">Create your account</h1>
      <p className="mb-5 mt-1 text-[13px] text-neutral-500">Start tracking work in minutes.</p>
      {error ? (
        <ErrorNote>
          That email is already registered. <Link>Log in instead</Link>
        </ErrorNote>
      ) : null}
      <div className="flex flex-col gap-4">
        <Field label="Email" type="email" placeholder="you@company.com" />
        <Field label="Password" type="password" hint="8–128 characters" />
        <Button variant="primary" full>
          Create account
        </Button>
      </div>
      <p className="mt-4 text-[11px] leading-snug text-neutral-400">
        By creating an account you agree to the Terms of Service and Privacy Policy.
      </p>
    </AuthLayout>
  );
}

export function ForgotPassword({ sent = false }: { sent?: boolean }) {
  return (
    <AuthLayout slide={2} footer={<Link>← Back to log in</Link>}>
      {sent ? (
        <div className="text-center">
          <Mail className="mx-auto mb-3 h-7 w-7 text-neutral-400" strokeWidth={1.5} />
          <h1 className="text-lg font-semibold text-neutral-900">Check your inbox</h1>
          <p className="mt-1 text-[13px] text-neutral-500">
            If an account exists for <span className="font-medium text-neutral-700">you@company.com</span>, a reset link
            is on its way.
          </p>
        </div>
      ) : (
        <>
          <h1 className="text-lg font-semibold text-neutral-900">Reset your password</h1>
          <p className="mb-5 mt-1 text-[13px] text-neutral-500">
            Enter your account email and we'll send a reset link.
          </p>
          <div className="flex flex-col gap-4">
            <Field label="Email" type="email" placeholder="you@company.com" />
            <Button variant="primary" full>
              Send reset link
            </Button>
          </div>
        </>
      )}
    </AuthLayout>
  );
}

export function ResetPassword() {
  return (
    <AuthLayout slide={0} footer={<Link>← Back to log in</Link>}>
      <h1 className="text-lg font-semibold text-neutral-900">Choose a new password</h1>
      <p className="mb-5 mt-1 text-[13px] text-neutral-500">
        For <span className="font-medium text-neutral-700">you@company.com</span>.
      </p>
      <div className="flex flex-col gap-4">
        <Field label="New password" type="password" hint="8–128 characters" />
        <Field label="Confirm new password" type="password" />
        <Button variant="primary" full>
          Update password
        </Button>
      </div>
    </AuthLayout>
  );
}

export function VerifyEmail({ verified = false }: { verified?: boolean }) {
  return (
    <AuthLayout slide={1} footer={<Link>← Back to log in</Link>}>
      {verified ? (
        <div className="text-center">
          <CheckCircle2 className="mx-auto mb-3 h-8 w-8 text-emerald-500" strokeWidth={1.5} />
          <h1 className="text-lg font-semibold text-neutral-900">Email verified</h1>
          <p className="mb-5 mt-1 text-[13px] text-neutral-500">Your account is ready to go.</p>
          <Button variant="primary" full>
            Continue to Keynote
          </Button>
        </div>
      ) : (
        <div className="text-center">
          <Mail className="mx-auto mb-3 h-8 w-8 text-neutral-400" strokeWidth={1.5} />
          <h1 className="text-lg font-semibold text-neutral-900">Check your inbox</h1>
          <p className="mb-5 mt-1 text-[13px] text-neutral-500">
            We sent a verification link to <span className="font-medium text-neutral-700">you@company.com</span>. Click
            it to activate your account.
          </p>
          <div className="flex flex-col gap-2">
            <Button variant="secondary" full>
              Resend email
            </Button>
            <Button variant="ghost" full>
              Change email address
            </Button>
          </div>
        </div>
      )}
    </AuthLayout>
  );
}
