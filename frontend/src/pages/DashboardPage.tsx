import { useEffect, useState } from 'react';
import {
  TrendingUp,
  FolderKanban,
  Users,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Clock,
  MoreHorizontal,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { useAuth } from '@/context/AuthContext';
import { api, getApiErrorMessage } from '@/lib/api';
import type { DashboardStat, Project } from '@/types';

const statIcons: Record<string, typeof TrendingUp> = {
  projects: FolderKanban,
  completed: CheckCircle2,
  tasks: Users,
  progress: TrendingUp,
};

const statusVariants: Record<Project['status'], 'success' | 'warning' | 'info'> = {
  active: 'success',
  paused: 'warning',
  completed: 'info',
};

interface DashboardStatsResponse {
  stats: DashboardStat[];
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [stats, setStats] = useState<DashboardStat[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const [projRes, statsRes] = await Promise.all([
          api.get<Project[]>('/projects/'),
          api.get<DashboardStatsResponse>('/dashboard/stats/'),
        ]);
        if (cancelled) return;
        setProjects(projRes.data);
        setStats(statsRes.data.stats);
      } catch (err) {
        if (!cancelled) setError(getApiErrorMessage(err, 'Could not load dashboard data.'));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const firstName = user?.first_name ?? 'there';

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink-900">Welcome back, {firstName}</h1>
          <p className="mt-1 text-sm text-ink-500">Here's what's happening with your projects today.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>New Project</Button>
      </div>

      {error && (
        <div className="rounded-xl border border-error-200 bg-error-50 px-4 py-3 text-sm text-error-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <div className="flex items-center justify-center py-8">
                <Spinner />
              </div>
            </Card>
          ))
        ) : (
          (stats ?? []).map((stat) => {
            const Icon = statIcons[stat.key] ?? TrendingUp;
            const up = stat.change >= 0;
            return (
              <Card key={stat.key} hover>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-ink-500">{stat.label}</p>
                    <p className="mt-1 text-2xl font-bold text-ink-900">{stat.value}</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs">
                  <span className={`inline-flex items-center gap-0.5 font-medium ${up ? 'text-accent-600' : 'text-error-600'}`}>
                    {up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                    {Math.abs(stat.change)}%
                  </span>
                  <span className="text-ink-400">vs last month</span>
                </div>
              </Card>
            );
          })
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card padding="none">
            <div className="flex items-center justify-between px-6 py-4 border-b border-ink-200">
              <h2 className="text-base font-semibold text-ink-900">Projects</h2>
              <Button variant="ghost" size="sm">View all</Button>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-16"><Spinner size="lg" /></div>
            ) : error ? (
              <ErrorState onRetry={() => window.location.reload()} />
            ) : !projects || projects.length === 0 ? (
              <EmptyState
                icon={<FolderKanban className="w-8 h-8" />}
                title="No projects yet"
                description="Create your first project to start tracking progress and collaborating with your team."
                action={{ label: 'New Project', onClick: () => {} }}
              />
            ) : (
              <div className="divide-y divide-ink-100">
                {projects.map((p) => (
                  <div key={p.id} className="px-6 py-4 hover:bg-ink-50/50 transition-colors group">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2.5">
                          <h3 className="text-sm font-semibold text-ink-900 truncate">{p.name}</h3>
                          <Badge variant={statusVariants[p.status]}>{p.status}</Badge>
                        </div>
                        <p className="mt-1 text-sm text-ink-500 truncate">{p.description}</p>
                        <div className="mt-3 flex items-center gap-4 text-xs text-ink-400">
                          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {p.members} members</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {p.updated_at}</span>
                        </div>
                      </div>
                      <div className="hidden sm:block w-28 shrink-0">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-ink-500">Progress</span>
                          <span className="font-medium text-ink-700">{p.progress}%</span>
                        </div>
                        <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
                          <div className="h-full bg-primary-500 rounded-full transition-all" style={{ width: `${p.progress}%` }} />
                        </div>
                      </div>
                      <button className="p-1.5 rounded-lg text-ink-400 opacity-0 group-hover:opacity-100 hover:bg-ink-100 transition-all">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div>
          <Card padding="none">
            <div className="px-6 py-4 border-b border-ink-200">
              <h2 className="text-base font-semibold text-ink-900">Recent Activity</h2>
            </div>
            <EmptyState title="No activity yet" description="Your recent actions will appear here once activity tracking is added." />
          </Card>
        </div>
      </div>
    </div>
  );
}
