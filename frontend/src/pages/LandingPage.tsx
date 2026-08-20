import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Zap,
  Shield,
  BarChart3,
  Users,
  Workflow,
  Globe,
  Check,
  LayoutDashboard,
  TrendingUp,
  FolderKanban,
  Calendar,
} from 'lucide-react';
import { LandingNavbar } from '@/components/layout/LandingNavbar';
import { LandingFooter } from '@/components/layout/LandingFooter';

const features = [
  { icon: Workflow, title: 'Unified Workflow', description: 'Bring tasks, projects, and communication into a single workspace so nothing falls through the cracks.' },
  { icon: BarChart3, title: 'Real-time Analytics', description: 'Track progress with live dashboards. Make data-driven decisions with clear, actionable insights.' },
  { icon: Users, title: 'Team Collaboration', description: 'Assign, mention, and collaborate in real time. Keep everyone aligned without endless meetings.' },
  { icon: Shield, title: 'Enterprise Security', description: 'SOC 2 compliant infrastructure with granular permissions and end-to-end encryption.' },
  { icon: Zap, title: 'Lightning Fast', description: 'Built on a modern stack for instant load times and a buttery-smooth experience on any device.' },
  { icon: Globe, title: 'Works Anywhere', description: 'Access your workspace from any browser, on any device. Offline mode keeps you productive.' },
];

const steps = [
  { icon: '1', title: 'Create an account', description: 'Sign up in seconds with just your email. No credit card required to get started.' },
  { icon: '2', title: 'Configure your workspace', description: 'Set up your team, invite members, and customize your workflow in a few clicks.' },
  { icon: '3', title: 'Manage everything', description: 'Run your projects, track metrics, and keep your team in sync — all from one dashboard.' },
];

const benefits = [
  'Reduce context switching by up to 60%',
  'Ship projects 2x faster with automated workflows',
  'Get full visibility into team capacity and progress',
  'Onboard new members in minutes, not days',
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <LandingNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-50/50 via-white to-white" />
        <div className="absolute top-20 right-0 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl" />
        <div className="absolute top-40 left-10 w-64 h-64 bg-accent-200/20 rounded-full blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-ink-200 px-4 py-1.5 text-sm text-ink-600 shadow-soft mb-6 animate-fade-in">
              <span className="flex h-2 w-2 rounded-full bg-accent-500" />
              New: Real-time collaboration is here
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance text-ink-900 leading-[1.1] animate-fade-in">
              Manage Everything.
              <br />
              <span className="text-primary-600">Build Smarter.</span>
            </h1>
            <p className="mt-6 text-lg text-ink-600 max-w-2xl mx-auto text-balance animate-fade-in">
              FlowSpace brings your tasks, projects, and team into one beautifully simple workspace.
              Plan less, do more, and keep everyone in sync.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in">
              <Link to="/signup" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 text-base font-medium text-white hover:bg-primary-700 transition-colors shadow-soft">
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#features" className="inline-flex h-12 items-center justify-center rounded-xl border border-ink-300 bg-white px-6 text-base font-medium text-ink-700 hover:bg-ink-50 transition-colors">
                Explore Features
              </a>
            </div>
            <p className="mt-4 text-sm text-ink-400">Free 14-day trial · No credit card required</p>
          </div>

          {/* Product preview */}
          <div className="mt-16 mx-auto max-w-5xl animate-fade-in">
            <div className="rounded-2xl border border-ink-200 bg-white shadow-elevated overflow-hidden">
              <div className="flex items-center gap-2 px-4 h-11 border-b border-ink-200 bg-ink-50">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-error-400" />
                  <span className="w-3 h-3 rounded-full bg-warning-400" />
                  <span className="w-3 h-3 rounded-full bg-accent-400" />
                </div>
                <span className="ml-3 text-xs text-ink-400">app.flowspace.app/dashboard</span>
              </div>
              <div className="p-6 bg-ink-50/50">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="h-5 w-32 bg-ink-200 rounded skeleton mb-2" />
                    <div className="h-3 w-48 bg-ink-100 rounded skeleton" />
                  </div>
                  <div className="h-9 w-24 bg-primary-600 rounded-lg" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[
                    { icon: TrendingUp, label: 'Revenue', value: '$48.2k' },
                    { icon: FolderKanban, label: 'Projects', value: '12' },
                    { icon: Users, label: 'Members', value: '24' },
                    { icon: Calendar, label: 'This Week', value: '8' },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-ink-200 bg-white p-4">
                      <div className="flex items-center gap-2 text-ink-400 mb-2">
                        <stat.icon className="w-4 h-4" />
                        <span className="text-xs font-medium text-ink-500">{stat.label}</span>
                      </div>
                      <p className="text-xl font-bold text-ink-900">{stat.value}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-ink-200 bg-white p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <LayoutDashboard className="w-4 h-4 text-primary-500" />
                    <span className="text-sm font-semibold text-ink-900">Project Progress</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { name: 'Website Redesign', pct: 75 },
                      { name: 'Mobile App v2', pct: 45 },
                      { name: 'API Migration', pct: 90 },
                    ].map((p) => (
                      <div key={p.name}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-ink-600">{p.name}</span>
                          <span className="text-ink-400">{p.pct}%</span>
                        </div>
                        <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
                          <div className="h-full bg-primary-500 rounded-full" style={{ width: `${p.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wider">Features</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-ink-900">Everything you need, nothing you don't</h2>
            <p className="mt-4 text-ink-600 text-lg">
              Powerful features designed to keep your team focused and your projects moving forward.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-ink-200 bg-white p-6 transition-all duration-200 hover:shadow-card hover:border-ink-300 hover:-translate-y-0.5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600 mb-4 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                  <feature.icon className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-lg font-semibold text-ink-900">{feature.title}</h3>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-ink-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wider">How It Works</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-ink-900">Get started in three simple steps</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-ink-300 to-transparent" />
            {steps.map((step) => (
              <div key={step.title} className="relative text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-ink-200 shadow-soft text-lg font-bold text-primary-600 mb-4 relative z-10">
                  {step.icon}
                </div>
                <h3 className="text-lg font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-600 max-w-xs mx-auto">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits / About */}
      <section id="about" className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold text-primary-600 uppercase tracking-wider">Why FlowSpace</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-ink-900">Built for teams that ship</h2>
              <p className="mt-4 text-ink-600 text-lg">
                Stop juggling tabs and tools. FlowSpace gives you a single source of truth for your entire team's work.
              </p>
              <ul className="mt-6 space-y-3">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-600 mt-0.5">
                      <Check className="w-4 h-4" />
                    </span>
                    <span className="text-ink-700">{b}</span>
                  </li>
                ))}
              </ul>
              <Link to="/signup" className="mt-8 inline-flex h-11 items-center gap-2 rounded-xl bg-primary-600 px-5 text-sm font-medium text-white hover:bg-primary-700 transition-colors shadow-soft">
                Start your free trial <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Active teams', value: '12,000+' },
                { label: 'Projects managed', value: '1.2M' },
                { label: 'Avg. time saved', value: '8 hrs/wk' },
                { label: 'Uptime', value: '99.9%' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-ink-200 bg-ink-50 p-6 text-center">
                  <p className="text-3xl font-bold text-primary-600">{stat.value}</p>
                  <p className="mt-1 text-sm text-ink-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 bg-ink-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-ink-900 px-8 py-14 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-600/10 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white text-balance">Ready to transform how your team works?</h2>
              <p className="mt-4 text-ink-300 text-lg max-w-2xl mx-auto">
                Join thousands of teams already using FlowSpace to manage their work and ship faster.
              </p>
              <Link to="/signup" className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-base font-medium text-ink-900 hover:bg-ink-100 transition-colors">
                Create your free account <ArrowRight className="w-5 h-5" />
              </Link>
              <p className="mt-4 text-sm text-ink-400">No credit card required · Cancel anytime</p>
            </div>
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
