'use client';

import { useTranslations } from 'next-intl';

export default function Features() {
  const t = useTranslations('Features');

  const features = [
    {
      titleKey: 'classBookings.title',
      descriptionKey: 'classBookings.description',
      icon: '📅',
      gradient: 'from-green-500 to-emerald-600',
    },
    {
      titleKey: 'workoutTracking.title',
      descriptionKey: 'workoutTracking.description',
      icon: '💪',
      gradient: 'from-blue-500 to-cyan-600',
    },
    {
      titleKey: 'progressDashboard.title',
      descriptionKey: 'progressDashboard.description',
      icon: '📊',
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      titleKey: 'memberEngagement.title',
      descriptionKey: 'memberEngagement.description',
      icon: '🎯',
      gradient: 'from-orange-500 to-red-600',
    },
    {
      titleKey: 'pushReminders.title',
      descriptionKey: 'pushReminders.description',
      icon: '🔔',
      gradient: 'from-teal-500 to-green-600',
    },
    {
      titleKey: 'trainerNotes.title',
      descriptionKey: 'trainerNotes.description',
      icon: '📝',
      gradient: 'from-indigo-500 to-blue-600',
    },
  ];

  return (
    <section className="py-20 bg-zinc-50">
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

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-zinc-200 hover:border-zinc-300 group"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center text-3xl mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                {t(feature.titleKey as any)}
              </h3>
              <p className="text-zinc-600 leading-relaxed">
                {t(feature.descriptionKey as any)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
