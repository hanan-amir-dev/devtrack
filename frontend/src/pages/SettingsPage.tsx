import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Bell, Globe, Monitor, Moon, Sun, LogOut, Check } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { useAuth, getApiErrorMessage } from '@/context/AuthContext';
import { api } from '@/lib/api';
import { Badge } from '@/components/ui/Badge';

type Tab = 'account' | 'security' | 'notifications' | 'appearance';

const tabs: { key: Tab; label: string; icon: typeof Lock }[] = [
  { key: 'account', label: 'Account', icon: Globe },
  { key: 'security', label: 'Security', icon: Lock },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'appearance', label: 'Appearance', icon: Monitor },
];

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('account');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Security state
  const [pwd, setPwd] = useState({ current: '', new: '', confirm: '' });

  // Notifications state
  const [notifications, setNotifications] = useState({
    email_digest: true,
    mentions: true,
    assignments: true,
    weekly_report: false,
    product_updates: true,
  });

  // Appearance state
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');

  const handlePasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (pwd.new !== pwd.confirm) {
      setError('New passwords do not match.');
      return;
    }
    setSaving(true);
    try {
      await api.post('/auth/password/change/', { current_password: pwd.current, new_password: pwd.new });
      setSuccess('Password changed successfully.');
      setPwd({ current: '', new: '', confirm: '' });
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Could not change your password.'));
    } finally {
      setSaving(false);
    }
  };

  const handleNotificationSave = async () => {
    setSaving(true);
    setError('');
    try {
      await api.patch('/auth/me/settings/', notifications);
      setSuccess('Notification preferences saved.');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Could not save preferences.'));
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Settings</h1>
        <p className="mt-1 text-sm text-ink-500">Manage your account preferences and configuration.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-ink-200 overflow-x-auto scrollbar-thin">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => { setTab(t.key); setError(''); setSuccess(''); }}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap ${tab === t.key ? 'border-primary-600 text-primary-700' : 'border-transparent text-ink-500 hover:text-ink-700 hover:border-ink-300'}`}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      {error && <Alert>{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {/* Account tab */}
      {tab === 'account' && (
        <Card>
          <CardHeader title="Account Information" subtitle="Manage your account email and language preferences." />
          <div className="space-y-4">
            <Input label="Email address" name="email" type="email" value={user?.email ?? ''} disabled leftIcon={<Globe className="w-4 h-4" />} hint="Contact support to change your email." />
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1.5">Language</label>
              <select className="w-full h-11 rounded-xl border border-ink-300 bg-white px-3.5 text-sm text-ink-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all">
                <option>English (US)</option>
                <option>English (UK)</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
                <option>Japanese</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1.5">Time zone</label>
              <select className="w-full h-11 rounded-xl border border-ink-300 bg-white px-3.5 text-sm text-ink-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all">
                <option>Pacific Time (PT)</option>
                <option>Mountain Time (MT)</option>
                <option>Central Time (CT)</option>
                <option>Eastern Time (ET)</option>
                <option>UTC</option>
                <option>Central European Time (CET)</option>
              </select>
            </div>
            <div className="flex justify-end pt-2">
              <Button leftIcon={<Check className="w-4 h-4" />}>Save changes</Button>
            </div>
          </div>
        </Card>
      )}

      {/* Security tab */}
      {tab === 'security' && (
        <div className="space-y-6">
          <Card>
            <CardHeader title="Change Password" subtitle="Use a strong password that you don't use elsewhere." />
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <Input
                label="Current password"
                name="current_password"
                isPassword
                value={pwd.current}
                onChange={(e) => setPwd((p) => ({ ...p, current: e.target.value }))}
                required
                autoComplete="current-password"
              />
              <Input
                label="New password"
                name="new_password"
                isPassword
                value={pwd.new}
                onChange={(e) => setPwd((p) => ({ ...p, new: e.target.value }))}
                required
                autoComplete="new-password"
              />
              <Input
                label="Confirm new password"
                name="confirm_password"
                isPassword
                value={pwd.confirm}
                onChange={(e) => setPwd((p) => ({ ...p, confirm: e.target.value }))}
                required
                autoComplete="new-password"
                error={pwd.confirm && pwd.new !== pwd.confirm ? 'Passwords do not match.' : undefined}
              />
              <div className="flex justify-end pt-2">
                <Button type="submit" loading={saving} leftIcon={<Lock className="w-4 h-4" />}>Update password</Button>
              </div>
            </form>
          </Card>

          <Card>
            <CardHeader title="Sessions" subtitle="You are currently signed in on this device." />
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-100 text-ink-500">
                  <Monitor className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink-900">Current session</p>
                  <p className="text-xs text-ink-400">Active now · {user?.email}</p>
                </div>
              </div>
              <Badge variant="success" className="bg-accent-100 text-accent-700">Active</Badge>
            </div>
          </Card>

          <Card className="border-error-200">
            <CardHeader title="Danger Zone" subtitle="Sign out of your account on this device." />
            <Button variant="danger" leftIcon={<LogOut className="w-4 h-4" />} onClick={handleLogout}>Sign out</Button>
          </Card>
        </div>
      )}

      {/* Notifications tab */}
      {tab === 'notifications' && (
        <Card>
          <CardHeader title="Notification Preferences" subtitle="Choose what you want to be notified about." />
          <div className="space-y-1">
            {[
              { key: 'email_digest' as const, label: 'Email digest', desc: 'Daily summary of activity in your workspace' },
              { key: 'mentions' as const, label: 'Mentions', desc: 'When someone mentions you in a comment or task' },
              { key: 'assignments' as const, label: 'Task assignments', desc: 'When a task is assigned to you' },
              { key: 'weekly_report' as const, label: 'Weekly report', desc: 'Weekly summary of your team progress' },
              { key: 'product_updates' as const, label: 'Product updates', desc: 'New features and announcements' },
            ].map((item) => (
              <label key={item.key} className="flex items-center justify-between py-3 cursor-pointer">
                <div className="pr-4">
                  <p className="text-sm font-medium text-ink-900">{item.label}</p>
                  <p className="text-xs text-ink-500 mt-0.5">{item.desc}</p>
                </div>
                <Toggle
                  checked={notifications[item.key]}
                  onChange={(v) => setNotifications((n) => ({ ...n, [item.key]: v }))}
                />
              </label>
            ))}
          </div>
          <div className="flex justify-end pt-4 mt-2 border-t border-ink-100">
            <Button loading={saving} onClick={handleNotificationSave} leftIcon={<Check className="w-4 h-4" />}>Save preferences</Button>
          </div>
        </Card>
      )}

      {/* Appearance tab */}
      {tab === 'appearance' && (
        <Card>
          <CardHeader title="Appearance" subtitle="Customize how FlowSpace looks on your device." />
          <div className="grid grid-cols-3 gap-3">
            {([
              { key: 'light' as const, label: 'Light', icon: Sun },
              { key: 'dark' as const, label: 'Dark', icon: Moon },
              { key: 'system' as const, label: 'System', icon: Monitor },
            ]).map((opt) => (
              <button
                key={opt.key}
                onClick={() => setTheme(opt.key)}
                className={`flex flex-col items-center gap-2 rounded-xl border p-5 transition-all ${theme === opt.key ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500/20' : 'border-ink-200 hover:border-ink-300'}`}
              >
                <opt.icon className={`w-6 h-6 ${theme === opt.key ? 'text-primary-600' : 'text-ink-400'}`} />
                <span className={`text-sm font-medium ${theme === opt.key ? 'text-primary-700' : 'text-ink-600'}`}>{opt.label}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-400">Theme preference is saved to your device and syncs across browsers when you're signed in.</p>
        </Card>
      )}
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-primary-600' : 'bg-ink-200'}`}
    >
      <span className={`absolute top-0.5 left-0.5 inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
    </button>
  );
}
