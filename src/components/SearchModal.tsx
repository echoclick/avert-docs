'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { buildSearchIndex, type SearchEntry } from '@/data/docs';

const searchIndex = buildSearchIndex();

function search(query: string): SearchEntry[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);
  return searchIndex
    .filter((entry) =>
      terms.every(
        (t) =>
          entry.title.toLowerCase().includes(t) ||
          entry.description.toLowerCase().includes(t) ||
          entry.content.toLowerCase().includes(t)
      )
    )
    .slice(0, 10);
}

export function SearchTrigger() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors"
        style={{
          background: 'var(--bg-tertiary)',
          color: 'var(--text-tertiary)',
          border: '1px solid var(--border-color)',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 512 512" fill="currentColor">
          <path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z" />
        </svg>
        <span>Search</span>
        <kbd
          className="ml-auto text-xs px-1.5 py-0.5 rounded"
          style={{ background: 'var(--bg-secondary)', color: 'var(--text-tertiary)' }}
        >
          ⌘K
        </kbd>
      </button>
      {open && typeof document !== 'undefined' && createPortal(<SearchDialog onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchEntry[]>([]);
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setResults(search(query));
    setSelected(0);
  }, [query]);

  const navigate = useCallback(
    (href: string) => {
      onClose();
      router.push(href);
    },
    [onClose, router]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, results.length - 1));
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    }
    if (e.key === 'Enter' && results[selected]) {
      navigate(results[selected].href);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]" onClick={onClose}>
      <div className="fixed inset-0 bg-black/60" />
      <div
        className="relative w-full max-w-lg mx-4 rounded-xl overflow-hidden shadow-2xl"
        style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b" style={{ borderColor: 'var(--border-color)' }}>
          <svg width="16" height="16" viewBox="0 0 512 512" fill="var(--text-tertiary)">
            <path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            placeholder="Search documentation…"
            className="flex-1 px-3 py-3 bg-transparent outline-none text-sm"
            style={{ color: 'var(--text-primary)' }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <kbd
            className="text-xs px-1.5 py-0.5 rounded"
            style={{ background: 'var(--bg-tertiary)', color: 'var(--text-tertiary)' }}
          >
            esc
          </kbd>
        </div>

        {query && (
          <div className="max-h-80 overflow-y-auto p-2">
            {results.length === 0 ? (
              <p className="p-4 text-center text-sm" style={{ color: 'var(--text-tertiary)' }}>
                No results found for &ldquo;{query}&rdquo;
              </p>
            ) : (
              <ul>
                {results.map((r, i) => (
                  <li key={r.href}>
                    <button
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                        i === selected ? '' : ''
                      }`}
                      style={{
                        background: i === selected ? 'var(--bg-tertiary)' : 'transparent',
                      }}
                      onClick={() => navigate(r.href)}
                      onMouseEnter={() => setSelected(i)}
                    >
                      <div className="font-medium" style={{ color: 'var(--text-primary)' }}>
                        {r.title}
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
                        {r.description}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {!query && (
          <div className="p-6 text-center">
            <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
              Search workflows, features, and guides.
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>
              Try &ldquo;hives&rdquo;, &ldquo;autobot&rdquo;, or &ldquo;wallet&rdquo;
            </p>
          </div>
        )}

        <div
          className="flex items-center gap-4 px-4 py-2 text-xs border-t"
          style={{ borderColor: 'var(--border-color)', color: 'var(--text-tertiary)' }}
        >
          <span><kbd className="px-1 py-0.5 rounded" style={{ background: 'var(--bg-tertiary)' }}>↑</kbd><kbd className="px-1 py-0.5 rounded ml-0.5" style={{ background: 'var(--bg-tertiary)' }}>↓</kbd> Navigate</span>
          <span><kbd className="px-1 py-0.5 rounded" style={{ background: 'var(--bg-tertiary)' }}>↵</kbd> Open</span>
          <span><kbd className="px-1 py-0.5 rounded" style={{ background: 'var(--bg-tertiary)' }}>esc</kbd> Close</span>
        </div>
      </div>
    </div>
  );
}
