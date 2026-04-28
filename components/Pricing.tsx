'use client';

import { useTranslations } from 'next-intl';

export default function Pricing() {
  const t = useTranslations('Pricing');

  const plans = [
    {
      planKey: 'starter',
      highlighted: false,
    },
    {
      planKey: 'growth',
      highlighted: true,
    },
    {
      planKey: 'pro',
      highlighted: false,
    },
  ];

  const getFeatures = (planKey: string): string[] => {
    const features = t.raw(`plans.${planKey}.features`);
    return Object.values(features) as string[];
  };

  return (
    <section id="membership" className="py-20 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-4">
            {t('sectionTitle')}{' '}
            <span className="bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent">
              {t('sectionTitleHighlight')}
            </span>
          </h2>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
            {t('sectionDescription')}
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => {
            const badge = t.raw(`plans.${plan.planKey}.badge`);
            const features = getFeatures(plan.planKey);
            
            return (
              <div
                key={index}
                className={`relative rounded-3xl p-8 transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-zinc-900 to-zinc-800 text-white shadow-2xl scale-105 border-2 border-green-500'
                    : 'bg-white text-zinc-900 shadow-lg hover:shadow-xl border border-zinc-200'
                }`}
              >
                {/* Badge */}
                {badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                    {badge}
                  </div>
                )}

                {/* Plan name */}
                <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-zinc-900'}`}>
                  {t(`plans.${plan.planKey}.name`)}
                </h3>
                
                {/* Description */}
                <p className={`text-sm mb-6 ${plan.highlighted ? 'text-zinc-300' : 'text-zinc-600'}`}>
                  {t(`plans.${plan.planKey}.description`)}
                </p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline">
                    <span className={`text-5xl font-bold ${plan.highlighted ? 'text-white' : 'text-zinc-900'}`}>
                      ${t(`plans.${plan.planKey}.price`)}
                    </span>
                    <span className={`ml-2 ${plan.highlighted ? 'text-zinc-400' : 'text-zinc-600'}`}>
                      /{t(`plans.${plan.planKey}.period`)}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <span className={`mr-3 mt-1 ${plan.highlighted ? 'text-green-400' : 'text-green-500'}`}>
                        ✓
                      </span>
                      <span className={plan.highlighted ? 'text-zinc-200' : 'text-zinc-700'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-green-500 to-blue-600 text-white hover:from-green-600 hover:to-blue-700 shadow-lg shadow-green-500/30'
                      : 'bg-zinc-900 text-white hover:bg-zinc-800'
                  }`}
                >
                  {t(`plans.${plan.planKey}.cta`)}
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="text-center text-zinc-600">
          <p className="mb-4">{t('trialNote')}</p>
          <p className="text-sm">
            {t('customSolution')}{' '}
            <a href="#contact" className="text-green-600 hover:text-green-700 font-semibold">
              {t('contactSales')}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
