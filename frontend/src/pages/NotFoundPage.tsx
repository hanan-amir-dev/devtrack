import { Link, useRouteError } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

interface RouteError {
  status?: number;
}

export default function NotFoundPage() {
  const error = useRouteError() as RouteError | undefined;
  const status = error?.status ?? 404;

  const messages: Record<number, { title: string; desc: string }> = {
    404: { title: 'Page not found', desc: "The page you're looking for doesn't exist or has been moved." },
    403: { title: 'Access denied', desc: "You don't have permission to access this page." },
    500: { title: 'Server error', desc: 'Something went wrong on our end. Please try again later.' },
  };

  const msg = messages[status] ?? messages[404];

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink-50 px-4">
      <div className="text-center max-w-md animate-fade-in">
        <p className="text-7xl font-bold text-primary-600">{status}</p>
        <h1 className="mt-4 text-2xl font-bold text-ink-900">{msg.title}</h1>
        <p className="mt-2 text-ink-500">{msg.desc}</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link to="/" className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary-600 px-5 text-sm font-medium text-white hover:bg-primary-700 transition-colors shadow-soft">
            <Home className="w-4 h-4" /> Back to home
          </Link>
          <button onClick={() => window.history.back()} className="inline-flex h-11 items-center gap-2 rounded-xl border border-ink-300 bg-white px-5 text-sm font-medium text-ink-700 hover:bg-ink-50 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Go back
          </button>
        </div>
      </div>
    </div>
  );
}
