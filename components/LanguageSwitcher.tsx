'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/src/i18n/routing';
import { useTransition } from 'react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (newLocale: 'en' | 'es') => {
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <div className="flex items-center gap-2 border border-zinc-700 rounded-full p-1">
      <button
        onClick={() => handleLanguageChange('en')}
        disabled={isPending}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
          locale === 'en'
            ? 'bg-gradient-to-r from-green-500 to-blue-600 text-white shadow-lg'
            : 'text-zinc-300 hover:text-white'
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>
      <button
        onClick={() => handleLanguageChange('es')}
        disabled={isPending}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
          locale === 'es'
            ? 'bg-gradient-to-r from-green-500 to-blue-600 text-white shadow-lg'
            : 'text-zinc-300 hover:text-white'
        }`}
        aria-label="Switch to Spanish"
      >
        ES
      </button>
    </div>
  );
}
