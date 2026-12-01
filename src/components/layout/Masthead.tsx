'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { SiteConfig } from '@/lib/config';
import PixelAvatar from '@/components/home/PixelAvatar';
import pixelStyles from '@/components/home/PixelAvatar.module.css';

// Handwritten name above every page, like a notebook's title line.
// The name is the page's h1 only on the home page; other pages title themselves.
export default function Masthead({ author }: { author: SiteConfig['author'] }) {
  const pathname = usePathname();
  const isHome = (pathname.replace(/\/$/, '') || '/') === '/';
  const Name = isHome ? 'h1' : 'p';

  return (
    <div className="nb-wrap">
      <div className="nb-masthead">
        <Name className="nb-name">
          {isHome ? author.name : <Link href="/">{author.name}</Link>}
          {author.name_zh && <span className="nb-name-zh" lang="zh-CN">{author.name_zh}</span>}
        </Name>
      </div>
      {isHome ? (
        <div className={pixelStyles.rail}>
          <hr />
          <PixelAvatar />
        </div>
      ) : <hr className="nb-rule" />}
    </div>
  );
}
