import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export const GA_MEASUREMENT_ID = 'G-5CMP6FFY3T';
export const PRIVACY_POLICY_VERSION = 'v2.1-2026-11';
const STORAGE_KEY = 'inaus_cookie_consent_v2';

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  decidedAt: string;
  policyVersion: string;
}

interface CookieConsentContextValue {
  preferences: CookiePreferences | null;
  hasDecided: boolean;
  isSettingsOpen: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  savePreferences: (analyticsEnabled: boolean) => void;
  openSettings: () => void;
  closeSettings: () => void;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: string]: unknown;
  }
}

const CookieConsentContext = createContext<CookieConsentContextValue | undefined>(undefined);

function clearGaCookies(): void {
  if (typeof document === 'undefined') return;
  const cookies = document.cookie.split(';');
  const hostname = window.location.hostname;
  const domainParts = hostname.split('.');
  const candidateDomains = ['', hostname, `.${hostname}`];

  if (domainParts.length >= 2) {
    const rootDomain = `.${domainParts.slice(-2).join('.')}`;
    candidateDomains.push(rootDomain);
  }

  for (const rawCookie of cookies) {
    const name = rawCookie.split('=')[0]?.trim();
    if (!name) continue;
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name === '_gat') {
      for (const domain of candidateDomains) {
        const domainAttr = domain ? `; domain=${domain}` : '';
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}; SameSite=Lax`;
      }
    }
  }
}

function enableGoogleAnalytics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;

  const existingScript = document.getElementById('inaus-ga4-script');
  if (!existingScript) {
    const script = document.createElement('script');
    script.id = 'inaus-ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
  }

  window.gtag('config', GA_MEASUREMENT_ID, {
    anonymize_ip: true,
    allow_google_signals: false,
  });
}

function disableGoogleAnalytics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;

  const existingScript = document.getElementById('inaus-ga4-script');
  if (existingScript) {
    existingScript.remove();
  }

  clearGaCookies();
}

export const CookieConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preferences, setPreferences] = useState<CookiePreferences | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
      if (typeof parsed.analytics === 'boolean') {
        return {
          essential: true,
          analytics: parsed.analytics,
          decidedAt: parsed.decidedAt || new Date().toISOString(),
          policyVersion: parsed.policyVersion || PRIVACY_POLICY_VERSION,
        };
      }
      return null;
    } catch {
      return null;
    }
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    if (preferences?.analytics) {
      enableGoogleAnalytics();
    } else {
      disableGoogleAnalytics();
    }
  }, [preferences]);

  const persist = useCallback((analyticsEnabled: boolean) => {
    const next: CookiePreferences = {
      essential: true,
      analytics: analyticsEnabled,
      decidedAt: new Date().toISOString(),
      policyVersion: PRIVACY_POLICY_VERSION,
    };
    setPreferences(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
    setIsSettingsOpen(false);
  }, []);

  const acceptAll = useCallback(() => persist(true), [persist]);
  const rejectAll = useCallback(() => persist(false), [persist]);
  const savePreferences = useCallback((analyticsEnabled: boolean) => persist(analyticsEnabled), [persist]);
  const openSettings = useCallback(() => setIsSettingsOpen(true), []);
  const closeSettings = useCallback(() => setIsSettingsOpen(false), []);

  return (
    <CookieConsentContext.Provider
      value={{
        preferences,
        hasDecided: preferences !== null,
        isSettingsOpen,
        acceptAll,
        rejectAll,
        savePreferences,
        openSettings,
        closeSettings,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
};

export function useCookieConsent(): CookieConsentContextValue {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error('useCookieConsent debe utilizarse dentro de CookieConsentProvider');
  }
  return ctx;
}
