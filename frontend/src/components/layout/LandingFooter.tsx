import { Link } from 'react-router-dom';
import { LayoutDashboard, Twitter, Github, Linkedin } from 'lucide-react';

const footerLinks = {
  Product: [
    { label: 'Features', href: '/#features' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Dashboard', href: '/dashboard' },
  ],
  Company: [
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: 'mailto:hello@flowspace.app' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};

export function LandingFooter() {
  return (
    <footer className="border-t border-ink-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
                <LayoutDashboard className="w-5 h-5" />
              </div>
              <span className="text-lg font-semibold text-ink-900">FlowSpace</span>
            </Link>
            <p className="text-sm text-ink-500 max-w-xs">
              The modern workspace that helps teams manage everything in one place. Build smarter, move faster.
            </p>
            <div className="flex gap-3 mt-4">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-100 text-ink-500 hover:bg-ink-200 hover:text-ink-700 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold text-ink-900 mb-3">{heading}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-sm text-ink-500 hover:text-ink-900 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-ink-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-ink-500">© {new Date().getFullYear()} FlowSpace. All rights reserved.</p>
          <p className="text-sm text-ink-500">Built with care for modern teams.</p>
        </div>
      </div>
    </footer>
  );
}
