'use client';

import { useTranslations } from 'next-intl';

export default function Engagement() {
  const t = useTranslations('Engagement');

  const engagementFeatures = [
    {
      titleKey: 'features.automatedReminders.title',
      descriptionKey: 'features.automatedReminders.description',
      icon: '🔔',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      titleKey: 'features.milestoneBadges.title',
      descriptionKey: 'features.milestoneBadges.description',
      icon: '🎖️',
      color: 'from-purple-500 to-pink-600',
    },
    {
      titleKey: 'features.checkinStreaks.title',
      descriptionKey: 'features.checkinStreaks.description',
      icon: '🔥',
      color: 'from-orange-500 to-red-600',
    },
    {
      titleKey: 'features.personalizedSuggestions.title',
      descriptionKey: 'features.personalizedSuggestions.description',
      icon: '🎯',
      color: 'from-green-500 to-emerald-600',
    },
  ];

  const retentionStats = [
    { metricKey: 'retentionStats.memberRetention.metric', value: '+35%', periodKey: 'retentionStats.memberRetention.period' },
    { metricKey: 'retentionStats.avgMonthlyVisits.metric', value: '12.4', periodKey: 'retentionStats.avgMonthlyVisits.period' },
    { metricKey: 'retentionStats.classAttendance.metric', value: '+28%', periodKey: 'retentionStats.classAttendance.period' },
  ];

  const flowSteps = [
    { dayKey: 'flowSteps.day1.day', actionKey: 'flowSteps.day1.action', status: 'sent' },
    { dayKey: 'flowSteps.day3.day', actionKey: 'flowSteps.day3.action', status: 'sent' },
    { dayKey: 'flowSteps.day7.day', actionKey: 'flowSteps.day7.action', status: 'sent' },
    { dayKey: 'flowSteps.day14.day', actionKey: 'flowSteps.day14.action', status: 'scheduled' },
    { dayKey: 'flowSteps.day30.day', actionKey: 'flowSteps.day30.action', status: 'scheduled' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-4">
            {t('sectionTitle')}{' '}
            <span className="bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent">
              {t('sectionTitleHighlight')}
            </span>
          </h2>
          <p className="text-xl text-zinc-600 max-w-3xl mx-auto">
            {t('sectionDescription')}
          </p>
        </div>

        {/* Retention stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {retentionStats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-zinc-50 to-zinc-100 rounded-2xl p-8 text-center border border-zinc-200 shadow-lg"
            >
              <div className="text-5xl font-bold bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-zinc-900 mb-1">
                {t(stat.metricKey as any)}
              </div>
              <div className="text-sm text-zinc-600">{t(stat.periodKey as any)}</div>
            </div>
          ))}
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {engagementFeatures.map((feature, index) => (
            <div
              key={index}
              className="flex gap-6 bg-gradient-to-br from-zinc-50 to-white rounded-2xl p-8 border border-zinc-200 hover:border-zinc-300 hover:shadow-xl transition-all duration-300"
            >
              <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-3xl shadow-lg`}>
                {feature.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                  {t(feature.titleKey as any)}
                </h3>
                <p className="text-zinc-600 leading-relaxed">
                  {t(feature.descriptionKey as any)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom panel */}
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-3xl p-12 text-white relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-blue-500/10 pointer-events-none" />
          
          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                {t('builtForTitle')}
              </h3>
              <p className="text-zinc-300 text-lg leading-relaxed mb-6">
                {t('builtForDescription')}
              </p>
              <ul className="space-y-3 mb-8">
                {['onboarding', 'winback', 'challenges', 'feedback'].map((key, i) => (
                  <li key={i} className="flex items-center text-zinc-300">
                    <span className="mr-3 text-green-400">✓</span>
                    {t(`builtForFeatures.${key}` as any)}
                  </li>
                ))}
              </ul>
              <button className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full hover:from-green-600 hover:to-blue-700 transition-all duration-200 font-semibold shadow-2xl shadow-green-500/30">
                {t('seeHowItWorks')}
              </button>
            </div>

            <div className="bg-zinc-800/50 backdrop-blur-sm rounded-2xl p-8 border border-zinc-700">
              <h4 className="text-xl font-semibold mb-6">{t('sampleFlowTitle')}</h4>
              <div className="space-y-4">
                {flowSteps.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-zinc-900/50 rounded-xl"
                  >
                    <div>
                      <div className="font-semibold text-sm text-zinc-400">{t(step.dayKey as any)}</div>
                      <div className="text-white">{t(step.actionKey as any)}</div>
                    </div>
                    <div className={`text-xs px-3 py-1 rounded-full ${step.status === 'sent' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>
                      {step.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
