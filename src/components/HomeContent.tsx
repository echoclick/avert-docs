'use client';

import Link from 'next/link';

function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const icons: Record<string, JSX.Element> = {
    rocket: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>,
    zap: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    wallet: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></svg>,
    link: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
    terminal: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    help: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    wrench: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
    chat: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  };
  return icons[name] || null;
}

const sections = [
  {
    title: 'Getting Started',
    description: 'Set up your account and learn the basics',
    href: '/docs/getting-started/what-is-avert',
    icon: 'rocket',
  },
  {
    title: 'Core Features',
    description: 'Dashboard, hives, pills, and social intelligence',
    href: '/docs/core-features/dashboard-and-feed',
    icon: 'zap',
  },
  {
    title: 'Trading',
    description: 'Wallets, swaps, autobot, and portfolio tracking',
    href: '/docs/trading/wallet-management',
    icon: 'wallet',
  },
  {
    title: 'Supported Chains',
    description: 'Solana, Ethereum, Base, and Robinhood Chain',
    href: '/docs/supported-chains/solana',
    icon: 'link',
  },
  {
    title: 'Terminal',
    description: 'Token research and trading interface',
    href: '/docs/terminal/using-the-terminal',
    icon: 'terminal',
  },
  {
    title: 'Settings',
    description: 'Customize appearance, alerts, and account preferences',
    href: '/docs/settings/appearance-and-themes',
    icon: 'settings',
  },
];

const references = [
  { title: 'FAQ', href: '/docs/resources/faq', icon: 'help' },
  { title: 'Troubleshooting', href: '/docs/resources/troubleshooting', icon: 'wrench' },
  { title: 'Support', href: '/docs/resources/support', icon: 'chat' },
];

export function HomeContent() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      {/* Hero */}
      <header className="mb-16">
        <div className="flex items-center gap-2.5 mb-6">
          <img src="/logo.svg" alt="Avert" width="22" height="22" className="avert-logo" />
          <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            Documentation
          </span>
        </div>
        <h1 className="text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
          Your guide to Avert.
        </h1>
        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
          Find coins before they find you.
        </p>
        <div className="flex items-center gap-3 mt-6">
          <a
            href="https://avert.click"
            className="inline-flex items-center px-5 py-2.5 text-sm font-medium rounded-lg transition-colors"
            style={{ background: '#fff', color: 'var(--bg-primary)' }}
          >
            Open Avert
          </a>
          <Link
            href="/docs/getting-started/what-is-avert"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-lg transition-colors"
            style={{
              color: 'var(--text-primary)',
              background: 'var(--bg-tertiary)',
            }}
          >
            Get started
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </header>

      {/* Explore the guides */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
          Explore the guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group block p-5 rounded-xl transition-colors no-underline"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
              }}
            >
              <div className="mb-3" style={{ color: 'var(--accent)' }}><Icon name={s.icon} /></div>
              <div className="font-medium text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
                {s.title}
              </div>
              <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                {s.description}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Useful references */}
      <section>
        <h2 className="text-xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
          Useful references
        </h2>
        <div className="flex flex-wrap gap-3">
          {references.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm transition-colors no-underline"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-secondary)',
              }}
            >
              <span style={{ color: 'var(--accent)' }}><Icon name={r.icon} size={18} /></span>
              {r.title}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
