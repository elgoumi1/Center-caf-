import { Locale } from '../types/marketplace';
import {
  CURRENCY_RATES_MAP,
  LOCALE_METADATA,
  SUPPORTED_LOCALE_CODES,
  UiDictionary,
} from './types';
import { getLocaleDir, isSupportedLocale, resolveInitialLocale } from './localeHelper';
import { EN_DICTIONARY } from './dictionaries/en';
import { AR_DICTIONARY } from './dictionaries/ar';
import { FR_DICTIONARY } from './dictionaries/fr';
import { ES_DICTIONARY } from './dictionaries/es';
import { DE_DICTIONARY } from './dictionaries/de';

export const DICTIONARIES: Record<Locale, UiDictionary> = {
  en: EN_DICTIONARY,
  ar: AR_DICTIONARY,
  fr: FR_DICTIONARY,
  es: ES_DICTIONARY,
  de: DE_DICTIONARY,
};

export function getDictionary(locale: Locale): UiDictionary {
  return DICTIONARIES[locale] ?? EN_DICTIONARY;
}

export {
  CURRENCY_RATES_MAP,
  LOCALE_METADATA,
  SUPPORTED_LOCALE_CODES,
  getLocaleDir,
  isSupportedLocale,
  resolveInitialLocale,
};
export type { UiDictionary };
export * from './contentTranslations';
