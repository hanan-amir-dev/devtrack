import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, ArrowLeft } from 'lucide-react';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      {/* Left panel - form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-12 py-8">
        <div className="w-full max-w-sm mx-auto">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-8">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <span className="text-lg font-semibold text-ink-900">FlowSpace</span>
          </Link>

          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-700 mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>

          <h1 className="text-2xl font-bold text-ink-900">{title}</h1>
          <p className="mt-2 text-sm text-ink-500">{subtitle}</p>

          <div className="mt-6">{children}</div>

          {footer && <div className="mt-6 text-center text-sm text-ink-500">{footer}</div>}
        </div>
      </div>

      {/* Right panel - visual */}
      <div className="hidden lg:flex lg:flex-1 relative bg-ink-900 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-accent-600/10 rounded-full blur-3xl" />
        <div className="relative flex flex-col justify-center px-16 text-white">
          <blockquote className="text-2xl font-medium leading-relaxed text-balance">
            "FlowSpace completely changed how our team operates. We went from scattered tools to one unified workspace overnight."
          </blockquote>
          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-sm font-semibold">
              SK
            </div>
            <div>
              <p className="text-sm font-medium">Sarah Kim</p>
              <p className="text-sm text-ink-400">Head of Product, Linear Labs</p>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { v: '12k+', l: 'Teams' },
              { v: '99.9%', l: 'Uptime' },
              { v: '4.9/5', l: 'Rating' },
            ].map((s) => (
              <div key={s.l}>
                <p className="text-2xl font-bold text-white">{s.v}</p>
                <p className="text-sm text-ink-400">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
