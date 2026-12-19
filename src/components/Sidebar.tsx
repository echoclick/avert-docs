'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { sidebarSections } from '@/data/docs';
import { SearchTrigger } from './SearchModal';

export function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-14 bottom-0 z-40 overflow-y-auto sidebar-scroll
          w-[var(--sidebar-width)] border-r
          transition-transform duration-200
          lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
      >
        <div className="p-4">
          <SearchTrigger />
        </div>

        <nav className="px-3 pb-8">
          {sidebarSections.map((section) => (
            <div key={section.title} className="mb-4">
              <div
                className="px-3 py-1.5 text-xs font-medium uppercase tracking-wider"
                style={{ color: 'var(--text-tertiary)' }}
              >
                {section.title}
              </div>
              <ul className="mt-0.5">
                {section.items.map((item) => {
                  const isActive = pathname === item.href || pathname === item.href + '/';
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`
                          flex items-center px-3 py-1.5 rounded-md text-sm transition-colors
                          ${isActive
                            ? 'font-medium'
                            : 'hover:bg-[var(--bg-tertiary)]'
                          }
                        `}
                        style={{
                          color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                          background: isActive ? 'var(--accent-muted)' : undefined,
                        }}
                      >
                        {isActive && (
                          <span
                            className="w-0.5 h-4 rounded-full mr-2 flex-shrink-0"
                            style={{ background: 'var(--accent)' }}
                          />
                        )}
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div
          className="border-t px-4 py-3 flex items-center gap-3"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <a
            href="https://x.com/AvertClick"
            target="_blank"
            rel="noreferrer"
            className="p-1.5 rounded-md hover:bg-[var(--bg-tertiary)]"
            style={{ color: 'var(--text-tertiary)' }}
          >
            <svg width="14" height="14" viewBox="0 0 512 512" fill="currentColor">
              <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
            </svg>
          </a>
          <a
            href="https://avert.click"
            target="_blank"
            rel="noreferrer"
            className="p-1.5 rounded-md hover:bg-[var(--bg-tertiary)]"
            style={{ color: 'var(--text-tertiary)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 3V5H5V19H19V14H21V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3.44772 3 4 3H10ZM17.5858 5H13V3H21V11H19V6.41421L12 13.4142L10.5858 12L17.5858 5Z" />
            </svg>
          </a>
        </div>
      </aside>
    </>
  );
}
