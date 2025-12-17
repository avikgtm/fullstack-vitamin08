'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

function Home() {
  const pathname = usePathname();
  const isDarkMode = pathname === '/dark-mode';
  const isLightMode = pathname === '/light-mode';

  return (
    <div
      className={clsx('container', {
        'dark-mode': isDarkMode,
        'light-mode': isLightMode,
      })}
    >
      <h1>Mode switcher</h1>
      <p>Use the links below to toggle between the dark and light mode routes.</p>
      <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
        <Link href="/dark-mode" className="mode-button">
          Dark-Mode
        </Link>
        <Link href="/light-mode" className="mode-button">
          Light-Mode
        </Link>
      </div>
    </div>
  );
}

export default Home;
