'use client';

import Link from 'next/link';
import { DocContent } from '@/components/DocContent';
import { TableOfContents } from '@/components/TableOfContents';
import type { DocPage } from '@/data/docs';

interface Props {
  doc: DocPage;
  headings: { id: string; text: string; level: number }[];
  prev: { title: string; href: string } | null;
  next: { title: string; href: string } | null;
}

export function DocPageContent({ doc, headings, prev, next }: Props) {
  return (
    <div className="flex">
      <main className="flex-1 min-w-0 max-w-[var(--content-max-width)] mx-auto px-6 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs mb-6" style={{ color: 'var(--text-tertiary)' }}>
          <Link href="/" className="hover:text-[var(--text-secondary)] transition-colors">
            Docs
          </Link>
          <span>/</span>
          <span style={{ color: 'var(--text-secondary)' }}>{doc.title}</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          {doc.title}
        </h1>
        <p className="text-base mb-8" style={{ color: 'var(--text-secondary)' }}>
          {doc.description}
        </p>

        {/* Content */}
        <DocContent content={doc.content} />

        {/* Prev/Next navigation */}
        <div
          className="flex items-center justify-between mt-16 pt-6 border-t"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {prev ? (
            <Link
              href={prev.href}
              className="flex items-center gap-2 text-sm transition-colors no-underline"
              style={{ color: 'var(--text-secondary)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              {prev.title}
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={next.href}
              className="flex items-center gap-2 text-sm transition-colors no-underline"
              style={{ color: 'var(--text-secondary)' }}
            >
              {next.title}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </main>

      <TableOfContents headings={headings} />
    </div>
  );
}
