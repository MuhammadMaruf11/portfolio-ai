'use client';

import { useEffect } from 'react';
import { SiteSettings } from '@/lib/cms/types';

interface ThemeStyleInjectorProps {
  settings?: SiteSettings | null;
}

function hexToRgba(hex: string, alpha: number): string {
  try {
    const cleanHex = hex.replace('#', '').trim();
    if (cleanHex.length === 3) {
      const r = parseInt(cleanHex[0] + cleanHex[0], 16);
      const g = parseInt(cleanHex[1] + cleanHex[1], 16);
      const b = parseInt(cleanHex[2] + cleanHex[2], 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    } else if (cleanHex.length === 6) {
      const r = parseInt(cleanHex.substring(0, 2), 16);
      const g = parseInt(cleanHex.substring(2, 4), 16);
      const b = parseInt(cleanHex.substring(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  } catch (e) {
    // fallback
  }
  return `rgba(2, 132, 199, ${alpha})`;
}

function getContrastForeground(hex: string): string {
  try {
    const cleanHex = hex.replace('#', '').trim();
    let r = 0, g = 0, b = 0;
    if (cleanHex.length === 3) {
      r = parseInt(cleanHex[0] + cleanHex[0], 16);
      g = parseInt(cleanHex[1] + cleanHex[1], 16);
      b = parseInt(cleanHex[2] + cleanHex[2], 16);
    } else if (cleanHex.length === 6) {
      r = parseInt(cleanHex.substring(0, 2), 16);
      g = parseInt(cleanHex.substring(2, 4), 16);
      b = parseInt(cleanHex.substring(4, 6), 16);
    }
    // Calculate relative luminance: (0.299*R + 0.587*G + 0.114*B)
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.6 ? '#0F172A' : '#FFFFFF';
  } catch (e) {
    return '#FFFFFF';
  }
}

export function ThemeStyleInjector({ settings }: ThemeStyleInjectorProps) {
  useEffect(() => {
    if (!settings) return;

    // Favicon management if provided by CMS
    if (settings.faviconUrl) {
      let link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = settings.faviconUrl;
    }
  }, [settings]);

  if (!settings) return null;

  const hasCustomColors =
    settings.primaryColor ||
    settings.secondaryColor ||
    settings.accentColor ||
    settings.customCss;

  if (!hasCustomColors) return null;

  const primary = settings.primaryColor || '#0284C7';
  const secondary = settings.secondaryColor || '#0F172A';
  const accent = settings.accentColor || primary;

  const primaryFg = getContrastForeground(primary);
  const secondaryFg = getContrastForeground(secondary);
  const accentFg = getContrastForeground(accent);
  const accentSubtleLight = hexToRgba(accent, 0.12);
  const accentSubtleDark = hexToRgba(accent, 0.22);

  return (
    <style
      id="cms-brand-theme-styles"
      dangerouslySetInnerHTML={{
        __html: `
        :root {
          --primary: ${primary};
          --primary-foreground: ${primaryFg};
          --secondary: ${secondary};
          --secondary-foreground: ${secondaryFg};
          --accent: ${accent};
          --accent-subtle: ${accentSubtleLight};
          --accent-foreground: ${accent};
        }
        .dark, [data-theme="dark"] {
          --primary: ${accent};
          --primary-foreground: ${accentFg};
          --secondary: ${secondary};
          --secondary-foreground: ${secondaryFg};
          --accent: ${accent};
          --accent-subtle: ${accentSubtleDark};
          --accent-foreground: #BAE6FD;
        }
        ${settings.customCss || ''}
      `,
      }}
    />
  );
}

