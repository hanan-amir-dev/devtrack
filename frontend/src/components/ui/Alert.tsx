import { ReactNode } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface AlertProps {
  variant?: 'error' | 'warning' | 'success' | 'info';
  title?: string;
  children?: ReactNode;
  onClose?: () => void;
  className?: string;
}

const variants = {
  error: { bg: 'bg-error-50', border: 'border-error-200', icon: 'text-error-600', title: 'text-error-800', body: 'text-error-700' },
  warning: { bg: 'bg-warning-50', border: 'border-warning-200', icon: 'text-warning-700', title: 'text-warning-800', body: 'text-warning-700' },
  success: { bg: 'bg-accent-50', border: 'border-accent-200', icon: 'text-accent-600', title: 'text-accent-800', body: 'text-accent-700' },
  info: { bg: 'bg-primary-50', border: 'border-primary-200', icon: 'text-primary-600', title: 'text-primary-800', body: 'text-primary-700' },
};

export function Alert({ variant = 'error', title, children, onClose, className = '' }: AlertProps) {
  const v = variants[variant];
  return (
    <div className={`flex items-start gap-3 rounded-xl border px-4 py-3 animate-slide-down ${v.bg} ${v.border} ${className}`}>
      <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${v.icon}`} />
      <div className="flex-1 min-w-0">
        {title && <p className={`text-sm font-semibold ${v.title}`}>{title}</p>}
        {children && <div className={`text-sm ${v.body} ${title ? 'mt-0.5' : ''}`}>{children}</div>}
      </div>
      {onClose && (
        <button onClick={onClose} className={`shrink-0 ${v.icon} hover:opacity-70`}>
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
