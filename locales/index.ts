import { ar } from './ar';
import { fr } from './fr';
import { en } from './en';

export type Locale = 'ar' | 'fr' | 'en';

export const translations = { ar, fr, en } as const;

export type TranslationKeys = typeof ar;

function getNested(obj: Record<string, unknown>, path: string): string | undefined {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current == null || typeof current !== 'object') return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  return typeof current === 'string' ? current : undefined;
}

export function t(locale: Locale, key: string): string {
  const value = getNested(translations[locale] as Record<string, unknown>, key);
  return value ?? key;
}
