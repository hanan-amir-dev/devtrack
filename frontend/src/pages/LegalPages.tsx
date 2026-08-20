import { LandingNavbar } from '@/components/layout/LandingNavbar';
import { LandingFooter } from '@/components/layout/LandingFooter';

interface LegalPageProps {
  title: string;
  sections: { heading: string; body: string }[];
}

function LegalPage({ title, sections }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <LandingNavbar />
      <div className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-ink-900">{title}</h1>
        <p className="mt-2 text-sm text-ink-400">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <div className="mt-10 space-y-8">
          {sections.map((s, i) => (
            <section key={i}>
              <h2 className="text-lg font-semibold text-ink-900">{s.heading}</h2>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
      <LandingFooter />
    </div>
  );
}

export function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        { heading: 'Information We Collect', body: 'We collect information you provide directly to us, such as your name, email address, and any content you create using FlowSpace. We also collect usage data including log data, device information, and cookies.' },
        { heading: 'How We Use Your Information', body: 'We use your information to provide, maintain, and improve our services, to communicate with you about updates, and to protect our users and our services.' },
        { heading: 'Information Sharing', body: 'We do not sell your personal information. We may share your information with service providers who assist us, when required by law, or in connection with a business transfer.' },
        { heading: 'Data Security', body: 'We use industry-standard security measures including encryption in transit and at rest, regular security audits, and strict access controls to protect your data.' },
        { heading: 'Your Rights', body: 'You have the right to access, correct, or delete your personal data. You can also opt out of certain communications at any time from your account settings.' },
        { heading: 'Contact Us', body: 'If you have questions about this Privacy Policy, please contact us at privacy@flowspace.app.' },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      sections={[
        { heading: 'Acceptance of Terms', body: 'By accessing or using FlowSpace, you agree to be bound by these Terms of Service. If you do not agree, please do not use our service.' },
        { heading: 'Use of Service', body: 'You may use FlowSpace only for lawful purposes and in accordance with these Terms. You are responsible for all content you create and share.' },
        { heading: 'Account Registration', body: 'You must provide accurate and complete information when creating an account. You are responsible for safeguarding your password and for any activity under your account.' },
        { heading: 'Subscription and Billing', body: 'Some features require a paid subscription. Subscription fees are billed in advance on a recurring basis. You can cancel your subscription at any time.' },
        { heading: 'Termination', body: 'We may suspend or terminate your account if you violate these Terms. You may close your account at any time from your settings.' },
        { heading: 'Limitation of Liability', body: 'FlowSpace is provided "as is" without warranties of any kind. We are not liable for indirect, incidental, or consequential damages.' },
        { heading: 'Contact', body: 'Questions about these Terms? Contact us at legal@flowspace.app.' },
      ]}
    />
  );
}
