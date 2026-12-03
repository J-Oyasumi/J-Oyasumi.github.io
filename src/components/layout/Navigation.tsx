'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import type { SiteConfig } from '@/types/site';

// Quiet notebook header: plain mono tabs top-right, the current one underlined.
export default function Navigation({ items }: { items: SiteConfig['navigation'] }) {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  return (
    <header className="nb-topbar">
      <nav className="nb-tabs" aria-label="Sections">
        {items.map((item) => (
          <Link
            key={item.target}
            href={item.href}
            className="nb-tab"
            aria-current={(item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)) ? 'page' : undefined}
          >
            <span className="nb-tab-label">
              <span>{item.title}</span>
              {item.emoji && <span className="nb-tab-emoji" aria-hidden="true">{item.emoji}</span>}
            </span>
          </Link>
        ))}
      </nav>
      <span className="flex items-center"><ThemeToggle /></span>
    </header>
  );
}
