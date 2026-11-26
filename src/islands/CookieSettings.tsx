import { useEffect } from 'react';
import * as CookieConsent from 'vanilla-cookieconsent';
import 'vanilla-cookieconsent/dist/cookieconsent.css';
import { loadAnalytics } from '@/lib/consent';

interface ConsentCopy {
  title: string;
  description: string;
  acceptAll: string;
  reject: string;
  manage: string;
  save: string;
  necessary: string;
  analytics: string;
}

interface Props {
  copies: Record<string, ConsentCopy>;
}

function consentTranslation(copy: ConsentCopy) {
  return {
    consentModal: {
      title: copy.title,
      description: copy.description,
      acceptAllBtn: copy.acceptAll,
      acceptNecessaryBtn: copy.reject,
      showPreferencesBtn: copy.manage,
    },
    preferencesModal: {
      title: copy.manage,
      acceptAllBtn: copy.acceptAll,
      acceptNecessaryBtn: copy.reject,
      savePreferencesBtn: copy.save,
      sections: [
        {
          title: copy.necessary,
          description: copy.description,
          linkedCategory: 'necessary' as const,
        },
        {
          title: copy.analytics,
          linkedCategory: 'analytics' as const,
        },
      ],
    },
  };
}

export default function CookieSettings(props: Props) {
  useEffect(() => {
    const initial = document.documentElement.dataset.lang === 'hr' ? 'hr' : 'en';
    const translations: Record<string, ReturnType<typeof consentTranslation>> = {};
    for (const [code, copy] of Object.entries(props.copies)) {
      translations[code] = consentTranslation(copy);
    }

    void CookieConsent.run({
      categories: {
        necessary: {
          enabled: true,
          readOnly: true,
        },
        analytics: {},
      },
      language: {
        default: initial,
        translations,
      },
      onConsent: () => {
        if (CookieConsent.acceptedCategory('analytics')) {
          loadAnalytics();
        }
      },
    });

    const onLang = (event: Event) => {
      const next = (event as CustomEvent<string>).detail;
      if (next) {
        void CookieConsent.setLanguage(next, true);
      }
    };
    window.addEventListener('hg:lang', onLang);
    return () => window.removeEventListener('hg:lang', onLang);
  }, [props.copies]);

  return null;
}
