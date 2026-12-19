'use client';

import { useEffect, useState } from 'react';

interface Heading {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-80px 0% -80% 0%', threshold: 0 }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <div className="hidden xl:block w-[var(--toc-width)] flex-shrink-0">
      <div className="sticky top-20 pl-6">
        <div
          className="text-xs font-medium uppercase tracking-wider mb-3"
          style={{ color: 'var(--text-tertiary)' }}
        >
          On this page
        </div>
        <nav>
          <ul className="relative space-y-0.5">
            <div
              className="absolute left-0 top-0 w-0.5 h-full rounded-full"
              style={{ background: 'var(--border-color)' }}
            />
            {headings.map((h) => (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  className={`
                    relative block py-1 text-xs transition-colors
                    ${h.level === 3 ? 'pl-6' : 'pl-4'}
                  `}
                  style={{
                    color: activeId === h.id ? 'var(--text-primary)' : 'var(--text-tertiary)',
                  }}
                >
                  {activeId === h.id && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-full"
                      style={{ background: 'var(--accent)' }}
                    />
                  )}
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
