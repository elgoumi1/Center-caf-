import { Locale } from '../types/marketplace';
import { LOCALE_METADATA, SUPPORTED_LOCALE_CODES } from './types';

export function isSupportedLocale(value: unknown): value is Locale {
  return (
    typeof value === 'string' &&
    (SUPPORTED_LOCALE_CODES as readonly string[]).includes(value)
  );
}

/**
 * Resolves the initial marketplace locale:
 * 1. Saved user preference from localStorage (supports JSON-encoded or raw string).
 * 2. Browser language fallback (e.g. ar-MA -> ar, fr-FR -> fr, es-ES -> es, de-DE -> de).
 * 3. Default English ('en') for first-time visitors with no matching preference.
 */
export function resolveInitialLocale(
  savedRaw: string | null | undefined,
  navigatorLang?: string | null
): Locale {
  if (savedRaw) {
    try {
      const parsed = JSON.parse(savedRaw);
      if (isSupportedLocale(parsed)) return parsed;
    } catch {
      const trimmed = savedRaw.trim();
      if (isSupportedLocale(trimmed)) return trimmed;
    }
  }

  if (navigatorLang && typeof navigatorLang === 'string') {
    const primary = navigatorLang.trim().toLowerCase().split(/[-_]/)[0];
    if (isSupportedLocale(primary)) {
      return primary;
    }
  }

  return 'en';
}

export function getLocaleDir(locale: Locale): 'ltr' | 'rtl' {
  return LOCALE_METADATA.find((l) => l.code === locale)?.dir ?? 'ltr';
}
