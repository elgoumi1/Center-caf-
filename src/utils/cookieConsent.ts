export type CookieConsentChoice = 'accepted' | 'essential_only';

export interface CookieConsentRecord {
  status: CookieConsentChoice;
  adPersonalization: boolean;
  updatedAt: string;
}

export const COOKIE_CONSENT_STORAGE_KEY = 'hc_cookie_consent_v1';

export function buildConsentRecord(choice: CookieConsentChoice): CookieConsentRecord {
  return {
    status: choice,
    adPersonalization: choice === 'accepted',
    updatedAt: new Date().toISOString(),
  };
}

export function parseConsentRecord(raw: string | null): CookieConsentRecord | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentRecord>;
    if (parsed.status === 'accepted' || parsed.status === 'essential_only') {
      return {
        status: parsed.status,
        adPersonalization: parsed.status === 'accepted',
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}
