import { useState, FormEvent, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ArrowRight, Check } from 'lucide-react';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { useAuth, getApiErrorMessage } from '@/context/AuthContext';

function getPasswordStrength(pwd: string): { score: number; label: string; color: string } {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  const labels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['bg-error-500', 'bg-error-500', 'bg-warning-500', 'bg-primary-500', 'bg-accent-500'];
  return { score, label: labels[score], color: colors[score] };
}

export default function SignupPage() {
  const { register, login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const strength = useMemo(() => getPasswordStrength(form.password), [form.password]);

  const passwordsMatch = form.confirm.length > 0 && form.password === form.confirm;
  const passwordMismatch = form.confirm.length > 0 && form.password !== form.confirm;

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (strength.score < 2) {
      setError('Please choose a stronger password.');
      return;
    }

    setLoading(true);
    try {
      await register({
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        password: form.password,
      });
      setSuccess('Account created! Signing you in…');
      await login(form.email, form.password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err, 'Could not create your account. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start your 14-day free trial. No credit card required."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary-600 hover:text-primary-700">
            Sign in
          </Link>
        </>
      }
    >
      {error && <Alert className="mb-4">{error}</Alert>}
      {success && <Alert variant="success" className="mb-4">{success}</Alert>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="First name"
            name="first_name"
            placeholder="Jane"
            leftIcon={<UserIcon className="w-4 h-4" />}
            value={form.first_name}
            onChange={update('first_name')}
            required
            autoComplete="given-name"
          />
          <Input
            label="Last name"
            name="last_name"
            placeholder="Doe"
            value={form.last_name}
            onChange={update('last_name')}
            required
            autoComplete="family-name"
          />
        </div>

        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@company.com"
          leftIcon={<Mail className="w-4 h-4" />}
          value={form.email}
          onChange={update('email')}
          required
          autoComplete="email"
        />

        <div>
          <Input
            label="Password"
            name="password"
            isPassword
            placeholder="Create a strong password"
            leftIcon={<Lock className="w-4 h-4" />}
            value={form.password}
            onChange={update('password')}
            required
            autoComplete="new-password"
          />
          {form.password && (
            <div className="mt-2 animate-slide-down">
              <div className="flex gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${i < strength.score ? strength.color : 'bg-ink-200'}`}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-ink-500">Password strength: <span className="font-medium text-ink-700">{strength.label}</span></p>
            </div>
          )}
        </div>

        <Input
          label="Confirm password"
          name="confirm"
          isPassword
          placeholder="Re-enter your password"
          leftIcon={<Lock className="w-4 h-4" />}
          value={form.confirm}
          onChange={update('confirm')}
          required
          autoComplete="new-password"
          error={passwordMismatch ? 'Passwords do not match.' : undefined}
          success={passwordsMatch ? 'Passwords match.' : undefined}
        />

        <p className="text-xs text-ink-500">
          By signing up, you agree to our{' '}
          <Link to="/terms" className="text-primary-600 hover:underline">Terms</Link> and{' '}
          <Link to="/privacy" className="text-primary-600 hover:underline">Privacy Policy</Link>.
        </p>

        <Button type="submit" fullWidth loading={loading} rightIcon={<ArrowRight className="w-4 h-4" />}>
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
}
