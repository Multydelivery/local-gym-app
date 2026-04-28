'use client';

import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('Footer');

  const navigation = {
    product: [
      { nameKey: 'navigation.product.features', href: '#' },
      { nameKey: 'navigation.product.pricing', href: '#membership' },
      { nameKey: 'navigation.product.caseStudies', href: '#' },
      { nameKey: 'navigation.product.demo', href: '#' },
    ],
    company: [
      { nameKey: 'navigation.company.about', href: '#' },
      { nameKey: 'navigation.company.blog', href: '#' },
      { nameKey: 'navigation.company.careers', href: '#' },
      { nameKey: 'navigation.company.contact', href: '#contact' },
    ],
    resources: [
      { nameKey: 'navigation.resources.documentation', href: '#' },
      { nameKey: 'navigation.resources.helpCenter', href: '#' },
      { nameKey: 'navigation.resources.apiReference', href: '#' },
      { nameKey: 'navigation.resources.community', href: '#' },
    ],
    legal: [
      { nameKey: 'navigation.legal.privacy', href: '#' },
      { nameKey: 'navigation.legal.terms', href: '#' },
      { nameKey: 'navigation.legal.cookiePolicy', href: '#' },
      { nameKey: 'navigation.legal.gdpr', href: '#' },
    ],
  };

  const social = [
    { name: 'Twitter', icon: '𝕏', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Facebook', icon: '👥', href: '#' },
  ];

  return (
    <footer id="contact" className="bg-zinc-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 pb-12 border-b border-zinc-800">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-4">
              {t('brand')}
            </h2>
            <p className="text-zinc-400 mb-6 leading-relaxed">
              {t('description')}
            </p>
            <div className="flex gap-4">
              {social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center hover:bg-zinc-700 transition-colors duration-200 text-xl"
                  aria-label={item.name}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Product links */}
          <div>
            <h3 className="font-semibold mb-4">{t('navigation.product.title')}</h3>
            <ul className="space-y-3">
              {navigation.product.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-zinc-400 hover:text-white transition-colors duration-200"
                  >
                    {t(item.nameKey as any)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="font-semibold mb-4">{t('navigation.company.title')}</h3>
            <ul className="space-y-3">
              {navigation.company.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-zinc-400 hover:text-white transition-colors duration-200"
                  >
                    {t(item.nameKey as any)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources links */}
          <div>
            <h3 className="font-semibold mb-4">{t('navigation.resources.title')}</h3>
            <ul className="space-y-3">
              {navigation.resources.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-zinc-400 hover:text-white transition-colors duration-200"
                  >
                    {t(item.nameKey as any)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h3 className="font-semibold mb-4">{t('navigation.legal.title')}</h3>
            <ul className="space-y-3">
              {navigation.legal.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-zinc-400 hover:text-white transition-colors duration-200"
                  >
                    {t(item.nameKey as any)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact section */}
        <div className="py-8 border-b border-zinc-800">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <h4 className="font-semibold mb-1">Address</h4>
                <p className="text-zinc-400 text-sm">
                  123 Fitness Street<br />
                  San Francisco, CA 94102
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📧</span>
              <div>
                <h4 className="font-semibold mb-1">Email</h4>
                <p className="text-zinc-400 text-sm">
                  hello@fitflowlocal.com<br />
                  support@fitflowlocal.com
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📞</span>
              <div>
                <h4 className="font-semibold mb-1">Phone</h4>
                <p className="text-zinc-400 text-sm">
                  Sales: (555) 123-4567<br />
                  Support: (555) 987-6543
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-400 text-sm">
            {t('copyright', { year: new Date().getFullYear() })}
          </p>
          <p className="text-zinc-500 text-sm">
            {t('builtWith')}
          </p>
        </div>
      </div>
    </footer>
  );
}
