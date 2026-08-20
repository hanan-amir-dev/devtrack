import { useState, FormEvent, useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { api, getApiErrorMessage } from '@/lib/api';

function getStrength(pwd: string) {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  const labels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['bg-error-500', 'bg-error-500', 'bg-warning-500', 'bg-primary-500', 'bg-accent-500'];
  return { score, label: labels[score], color: colors[score] };
}

export default function ResetPasswordPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const token = params.get('token') ?? '';

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const strength = useMemo(() => getStrength(password), [password]);
  const match = confirm.length > 0 && password === confirm;
  const mismatch = confirm.length > 0 && password !== confirm;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (strength.score < 2) {
      setError('Please choose a stronger password.');
      return;
    }
    setLoading(true);
    try {
      await api.post('/auth/password/reset/confirm/', { token, password });
      setDone(true);
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Could not reset your password. The link may have expired.'));
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <AuthLayout title="Password reset" subtitle="Your password has been updated.">
        <div className="rounded-xl border border-accent-200 bg-accent-50 p-6 text-center animate-fade-in">
          <CheckCircle2 className="w-10 h-10 text-accent-600 mx-auto mb-3" />
          <p className="text-sm text-accent-800">Your password has been reset successfully. Redirecting you to sign in…</p>
          <Link to="/login" className="mt-4 inline-block text-sm font-medium text-primary-600 hover:text-primary-700">
            Go to sign in
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Set a new password"
      subtitle="Choose a strong password for your account."
      footer={
        <>
          <Link to="/login" className="font-medium text-primary-600 hover:text-primary-700">
            Back to sign in
          </Link>
        </>
      }
    >
      {error && <Alert className="mb-4">{error}</Alert>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            label="New password"
            name="password"
            isPassword
            placeholder="Enter new password"
            leftIcon={<Lock className="w-4 h-4" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password"
          />
          {password && (
            <div className="mt-2 animate-slide-down">
              <div className="flex gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i < strength.score ? strength.color : 'bg-ink-200'}`} />
                ))}
              </div>
              <p className="mt-1 text-xs text-ink-500">Strength: <span className="font-medium text-ink-700">{strength.label}</span></p>
            </div>
          )}
        </div>

        <Input
          label="Confirm new password"
          name="confirm"
          isPassword
          placeholder="Re-enter new password"
          leftIcon={<Lock className="w-4 h-4" />}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
          autoComplete="new-password"
          error={mismatch ? 'Passwords do not match.' : undefined}
          success={match ? 'Passwords match.' : undefined}
        />

        <Button type="submit" fullWidth loading={loading} rightIcon={<ArrowRight className="w-4 h-4" />}>
          Reset password
        </Button>
      </form>
    </AuthLayout>
  );
}
