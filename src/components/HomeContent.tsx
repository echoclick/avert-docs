'use client';

import Link from 'next/link';

const sections = [
  {
    title: 'Getting Started',
    description: 'Set up your account and learn the basics',
    href: '/docs/getting-started/what-is-avert',
    icon: '🚀',
  },
  {
    title: 'Core Features',
    description: 'Dashboard, hives, pills, and social intelligence',
    href: '/docs/core-features/dashboard-and-feed',
    icon: '⚡',
  },
  {
    title: 'Trading',
    description: 'Wallets, swaps, autobot, and portfolio tracking',
    href: '/docs/trading/wallet-management',
    icon: '💰',
  },
  {
    title: 'Supported Chains',
    description: 'Solana, Ethereum, Base, and Robinhood Chain',
    href: '/docs/supported-chains/solana',
    icon: '🔗',
  },
  {
    title: 'Terminal',
    description: 'Token research and trading interface',
    href: '/docs/terminal/using-the-terminal',
    icon: '🖥️',
  },
  {
    title: 'Settings',
    description: 'Customize appearance, alerts, and account preferences',
    href: '/docs/settings/appearance-and-themes',
    icon: '⚙️',
  },
];

const references = [
  { title: 'FAQ', href: '/docs/resources/faq', icon: '❓' },
  { title: 'Troubleshooting', href: '/docs/resources/troubleshooting', icon: '🔧' },
  { title: 'Support', href: '/docs/resources/support', icon: '💬' },
];

export function HomeContent() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      {/* Hero */}
      <header className="mb-16">
        <div className="flex items-center gap-2.5 mb-6">
          <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="4.7" r="4.7" fill="var(--accent)" />
            <circle cx="16" cy="27.29" r="4.7" fill="var(--accent)" />
            <circle cx="27.29" cy="16" r="4.7" fill="var(--accent)" />
            <circle cx="4.7" cy="16" r="4.7" fill="var(--accent)" />
          </svg>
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
            className="inline-flex items-center px-5 py-2.5 text-sm font-medium rounded-lg text-white transition-colors"
            style={{ background: 'var(--accent)' }}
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
              <div className="text-2xl mb-3">{s.icon}</div>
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
              <span>{r.icon}</span>
              {r.title}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
