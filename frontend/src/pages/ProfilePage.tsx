import { useState, FormEvent } from 'react';
import {
  Mail,
  Briefcase,
  MapPin,
  Globe,
  Calendar,
  Camera,
  Save,
} from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { Spinner } from '@/components/ui/Spinner';
import { useAuth, getApiErrorMessage } from '@/context/AuthContext';

export default function ProfilePage() {
  const { user, updateProfile, loading: authLoading } = useAuth();
  const [form, setForm] = useState({
    first_name: user?.first_name ?? '',
    last_name: user?.last_name ?? '',
    job_title: user?.job_title ?? '',
    company: user?.company ?? '',
    location: user?.location ?? '',
    website: user?.website ?? '',
    bio: user?.bio ?? '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (authLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!user) return null;

  const initials = `${user.first_name?.[0] ?? ''}${user.last_name?.[0] ?? ''}`.toUpperCase();

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setSaving(true);
    try {
      await updateProfile(form);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Could not save your profile. Please try again.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Profile</h1>
        <p className="mt-1 text-sm text-ink-500">Manage your personal information and how you appear to others.</p>
      </div>

      {/* Avatar header */}
      <Card>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-primary-600 text-white text-2xl font-bold">
              {initials}
            </div>
            <button className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white border border-ink-200 text-ink-600 shadow-soft hover:bg-ink-50 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-semibold text-ink-900">{user.first_name} {user.last_name}</h2>
            <p className="text-sm text-ink-500 flex items-center justify-center sm:justify-start gap-1.5 mt-1">
              <Mail className="w-4 h-4" /> {user.email}
            </p>
            {user.date_joined && (
              <p className="text-xs text-ink-400 flex items-center justify-center sm:justify-start gap-1.5 mt-1">
                <Calendar className="w-3.5 h-3.5" /> Joined {new Date(user.date_joined).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
              </p>
            )}
          </div>
        </div>
      </Card>

      {error && <Alert>{error}</Alert>}
      {success && <Alert variant="success">Profile updated successfully.</Alert>}

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader title="Personal Information" subtitle="Update your name and contact details." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="First name" name="first_name" value={form.first_name} onChange={update('first_name')} />
            <Input label="Last name" name="last_name" value={form.last_name} onChange={update('last_name')} />
            <Input label="Email" name="email" type="email" value={user.email} disabled leftIcon={<Mail className="w-4 h-4" />} hint="Contact support to change your email." />
            <Input label="Job title" name="job_title" placeholder="Product Designer" value={form.job_title} onChange={update('job_title')} leftIcon={<Briefcase className="w-4 h-4" />} />
            <Input label="Company" name="company" placeholder="Acme Inc." value={form.company} onChange={update('company')} />
            <Input label="Location" name="location" placeholder="San Francisco, CA" value={form.location} onChange={update('location')} leftIcon={<MapPin className="w-4 h-4" />} />
            <Input label="Website" name="website" placeholder="https://yoursite.com" value={form.website} onChange={update('website')} leftIcon={<Globe className="w-4 h-4" />} />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-ink-700 mb-1.5">Bio</label>
            <textarea
              name="bio"
              rows={4}
              placeholder="Write a short bio about yourself…"
              value={form.bio}
              onChange={update('bio')}
              className="w-full rounded-xl border border-ink-300 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
            />
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <Button type="button" variant="outline">Cancel</Button>
            <Button type="submit" loading={saving} leftIcon={<Save className="w-4 h-4" />}>Save changes</Button>
          </div>
        </Card>
      </form>
    </div>
  );
}
