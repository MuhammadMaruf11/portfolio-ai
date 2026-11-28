'use client';

import React, { useRef } from 'react';
import { Sun, Moon, Laptop, Check } from 'lucide-react';
import { useTheme, useIsMounted } from './ThemeProvider';
import { ThemeMode } from '@/lib/cms/types';

interface ThemeToggleProps {
  variant?: 'compact' | 'segmented';
  className?: string;
  id?: string;
}

export function ThemeToggle({ variant = 'segmented', className = '', id }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();

  if (!mounted) {
    // Render placeholder with identical dimensions to prevent layout shift
    return (
      <div
        className={`h-8 w-24 rounded-full bg-[#EFEBE4] dark:bg-[#202530] animate-pulse ${className}`}
        aria-hidden="true"
      />
    );
  }

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={() => {
          if (theme === 'light') setTheme('dark');
          else if (theme === 'dark') setTheme('system');
          else setTheme('light');
        }}
        className={`relative inline-flex items-center justify-center w-8 h-8 rounded-full border border-border bg-surface text-foreground-muted hover:text-foreground hover:bg-surface-subtle transition-all duration-200 cursor-pointer shadow-2xs ${className}`}
        title={`Current mode: ${theme} (Click to toggle)`}
        aria-label={`Toggle theme, current is ${theme}`}
      >
        {resolvedTheme === 'dark' ? (
          <Moon className="w-3.5 h-3.5 text-accent" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-amber-600" />
        )}
      </button>
    );
  }

  // Segmented Pill (Light / Dark / System)
  const options: { mode: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { mode: 'light', label: 'Light', icon: <Sun className="w-3 h-3 shrink-0" /> },
    { mode: 'dark', label: 'Dark', icon: <Moon className="w-3 h-3 shrink-0" /> },
    { mode: 'system', label: 'System', icon: <Laptop className="w-3 h-3 shrink-0" /> },
  ];

  return (
    <div
      id={id || 'theme-toggle-segmented'}
      className={`relative inline-flex items-center p-0.5 rounded-full border border-border bg-surface-subtle shadow-2xs whitespace-nowrap shrink-0 ${className}`}
      role="radiogroup"
      aria-label="Theme mode selector"
    >
      {options.map((option) => {
        const isSelected = theme === option.mode;
        return (
          <button
            key={`theme-opt-${option.mode}`}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => setTheme(option.mode)}
            className={`relative flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
              isSelected
                ? 'bg-surface text-foreground shadow-2xs font-semibold'
                : 'text-foreground-muted hover:text-foreground hover:bg-surface/50'
            }`}
            title={`Switch to ${option.label} mode`}
          >
            <span
              className={`transition-colors shrink-0 ${
                isSelected ? 'text-accent' : 'text-foreground-subtle'
              }`}
            >
              {option.icon}
            </span>
            <span className="text-[11px] whitespace-nowrap">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
