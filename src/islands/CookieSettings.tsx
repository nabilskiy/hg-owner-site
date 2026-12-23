import { useEffect } from 'react';
import 'vanilla-cookieconsent/dist/cookieconsent.css';
import type { Locale } from '@/i18n/config';
import { loadAnalytics } from '@/lib/consent';

export interface ConsentCopy {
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
  lang: Locale;
  copy: ConsentCopy;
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

export default function CookieSettings({ lang, copy }: Props) {
  useEffect(() => {
    // Load dynamically because vanilla-cookieconsent ships UMD for Node main and named ESM for Vite.
    void import('vanilla-cookieconsent').then(({ acceptedCategory, run }) => {
      void run({
        categories: {
          necessary: {
            enabled: true,
            readOnly: true,
          },
          analytics: {},
        },
        language: {
          default: lang,
          translations: {
            [lang]: consentTranslation(copy),
          },
        },
        onConsent: () => {
          if (acceptedCategory('analytics')) {
            loadAnalytics();
          }
        },
      });
    });
  }, [lang, copy]);

  return null;
}
