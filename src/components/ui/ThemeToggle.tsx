'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

// Hydration-safe mount flag: the server snapshot is false, so the first client
// render keeps the static accessible name and only the post-hydration render
// swaps it for the theme-aware one.
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      data-theme-toggle
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-line bg-surface px-0 text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink sm:px-3"
    >
      <Sun className="size-4 dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-4 dark:block" aria-hidden="true" />
      <span className="hidden text-small sm:inline" aria-hidden="true">
        <span className="dark:hidden">Light</span>
        <span className="hidden dark:block">Dark</span>
      </span>
      <span className="sr-only">
        {mounted
          ? isDark
            ? 'Dark theme selected. Switch to light theme.'
            : 'Light theme selected. Switch to dark theme.'
          : 'Switch colour theme'}
      </span>
    </button>
  );
}
