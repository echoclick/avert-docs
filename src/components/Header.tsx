'use client';

import Link from 'next/link';
import { useTheme } from './ThemeProvider';

export function Header({ onMenuToggle }: { onMenuToggle?: () => void }) {
  const { theme, toggle } = useTheme();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center h-14 px-4 border-b"
      style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
    >
      <div className="flex items-center gap-3 flex-1">
        {onMenuToggle && (
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-1.5 rounded-md hover:bg-[var(--bg-tertiary)]"
            aria-label="Toggle navigation"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        )}

        <Link href="/" className="flex items-center gap-2.5 text-[var(--text-primary)] no-underline">
          <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="4.7" r="4.7" fill="var(--accent)" />
            <circle cx="16" cy="27.29" r="4.7" fill="var(--accent)" />
            <circle cx="27.29" cy="16" r="4.7" fill="var(--accent)" />
            <circle cx="4.7" cy="16" r="4.7" fill="var(--accent)" />
          </svg>
          <span className="font-semibold text-sm" style={{ color: 'var(--text-secondary)' }}>Documentation</span>
        </Link>
      </div>

      <nav className="hidden md:flex items-center gap-5 text-sm" style={{ color: 'var(--text-secondary)' }}>
        <a href="https://avert.click" className="hover:text-[var(--text-primary)] transition-colors">Product</a>
        <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">Docs</Link>
        <a href="https://avert.click" className="hover:text-[var(--text-primary)] transition-colors">Changelog</a>
      </nav>

      <div className="flex items-center gap-2 ml-4">
        <button
          onClick={toggle}
          className="p-2 rounded-md hover:bg-[var(--bg-tertiary)] transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" style={{ color: 'var(--text-secondary)' }}>
              <path d="M5 12a1 1 0 0 0-1-1H3a1 1 0 0 0 0 2h1a1 1 0 0 0 1-1Zm.64 5-.71.71a1 1 0 0 0 0 1.41 1 1 0 0 0 1.41 0l.71-.71A1 1 0 0 0 5.64 17ZM12 5a1 1 0 0 0 1-1V3a1 1 0 0 0-2 0v1a1 1 0 0 0 1 1Zm5.66 2.34a1 1 0 0 0 .7-.29l.71-.71a1 1 0 1 0-1.41-1.41l-.66.71a1 1 0 0 0 0 1.41 1 1 0 0 0 .66.29Zm-12-.29a1 1 0 0 0 1.41 0 1 1 0 0 0 0-1.41l-.71-.71a1.004 1.004 0 1 0-1.43 1.41l.73.71ZM21 11h-1a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2Zm-2.64 6A1 1 0 0 0 17 18.36l.71.71a1 1 0 0 0 1.41 0 1 1 0 0 0 0-1.41l-.76-.66ZM12 6.5a5.5 5.5 0 1 0 5.5 5.5A5.51 5.51 0 0 0 12 6.5Zm0 9a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Zm0 3.5a1 1 0 0 0-1 1v1a1 1 0 0 0 2 0v-1a1 1 0 0 0-1-1Z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" style={{ color: 'var(--text-secondary)' }}>
              <path d="M15.9 12.2A6.3 6.3 0 0 1 7.8 4.1 6.4 6.4 0 1 0 15.9 12.2Z" />
            </svg>
          )}
        </button>

        <a
          href="https://avert.click"
          className="hidden md:inline-flex items-center px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors"
          style={{ background: 'var(--accent)', color: '#fff' }}
        >
          Open Avert
        </a>
      </div>
    </header>
  );
}
