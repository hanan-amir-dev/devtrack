import { forwardRef, InputHTMLAttributes, ReactNode, useState } from 'react';
import { Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: string;
  hint?: ReactNode;
  leftIcon?: ReactNode;
  isPassword?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, success, hint, leftIcon, isPassword, className = '', type = 'text', id, ...props }, ref) => {
    const [show, setShow] = useState(false);
    const inputId = id || props.name;
    const inputType = isPassword ? (show ? 'text' : 'password') : type;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-ink-700 mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            type={inputType}
            className={`w-full h-11 rounded-xl border bg-white px-3.5 text-sm text-ink-900 placeholder:text-ink-400 transition-all duration-150 ${leftIcon ? 'pl-10' : ''} ${isPassword ? 'pr-11' : ''} ${error ? 'border-error-500 focus:ring-2 focus:ring-error-500/20' : success ? 'border-accent-500 focus:ring-2 focus:ring-accent-500/20' : 'border-ink-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20'} ${className}`}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600 transition-colors"
              tabIndex={-1}
            >
              {show ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
            </button>
          )}
        </div>
        {error && (
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-error-600 animate-slide-down">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </p>
        )}
        {success && !error && (
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-accent-600">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {success}
          </p>
        )}
        {hint && !error && !success && <p className="mt-1.5 text-sm text-ink-500">{hint}</p>}
      </div>
    );
  },
);
Input.displayName = 'Input';
