'use client';

import { useTranslations } from 'next-intl';

export default function Classes() {
  const t = useTranslations('Classes');

  const classes = [
    {
      nameKey: 'hiitBurn',
      timeKey: 'time.hiitBurn',
      coachKey: 'coach.sarahMitchell',
      difficultyKey: 'difficulty.advanced',
      availableSpots: 3,
      totalSpots: 20,
      durationKey: 'duration.45min',
      categoryKey: 'category.cardio',
    },
    {
      nameKey: 'strengthFoundations',
      timeKey: 'time.strengthFoundations',
      coachKey: 'coach.marcusJohnson',
      difficultyKey: 'difficulty.beginner',
      availableSpots: 12,
      totalSpots: 15,
      durationKey: 'duration.60min',
      categoryKey: 'category.strength',
    },
    {
      nameKey: 'boxingConditioning',
      timeKey: 'time.boxingConditioning',
      coachKey: 'coach.alexRivera',
      difficultyKey: 'difficulty.intermediate',
      availableSpots: 7,
      totalSpots: 18,
      durationKey: 'duration.50min',
      categoryKey: 'category.combat',
    },
    {
      nameKey: 'mobilityRecovery',
      timeKey: 'time.mobilityRecovery',
      coachKey: 'coach.emmaChen',
      difficultyKey: 'difficulty.allLevels',
      availableSpots: 15,
      totalSpots: 25,
      durationKey: 'duration.40min',
      categoryKey: 'category.recovery',
    },
  ];

  const getDifficultyColor = (difficultyKey: string) => {
    if (difficultyKey.includes('beginner')) return 'bg-green-100 text-green-700';
    if (difficultyKey.includes('intermediate')) return 'bg-yellow-100 text-yellow-700';
    if (difficultyKey.includes('advanced')) return 'bg-red-100 text-red-700';
    return 'bg-blue-100 text-blue-700';
  };

  return (
    <section id="classes" className="py-20 bg-white">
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

        {/* Classes grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {classes.map((classItem, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-zinc-50 to-zinc-100 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-zinc-200 hover:border-zinc-300 flex flex-col"
            >
              {/* Category badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold px-3 py-1 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full">
                  {t(classItem.categoryKey as any)}
                </span>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getDifficultyColor(classItem.difficultyKey)}`}>
                  {t(classItem.difficultyKey as any)}
                </span>
              </div>

              {/* Class name */}
              <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                {t(classItem.nameKey as any)}
              </h3>

              {/* Details */}
              <div className="space-y-2 mb-4 flex-1">
                <div className="flex items-center text-zinc-600">
                  <span className="mr-2">🕐</span>
                  <span className="text-sm">{t(classItem.timeKey as any)}</span>
                </div>
                <div className="flex items-center text-zinc-600">
                  <span className="mr-2">👤</span>
                  <span className="text-sm">{t(classItem.coachKey as any)}</span>
                </div>
                <div className="flex items-center text-zinc-600">
                  <span className="mr-2">⏱️</span>
                  <span className="text-sm">{t(classItem.durationKey as any)}</span>
                </div>
              </div>

              {/* Availability */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-zinc-600">{t('availability')}</span>
                  <span className={`font-semibold ${classItem.availableSpots < 5 ? 'text-red-600' : 'text-green-600'}`}>
                    {classItem.availableSpots}/{classItem.totalSpots} {t('spots')}
                  </span>
                </div>
                <div className="w-full bg-zinc-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-green-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(classItem.availableSpots / classItem.totalSpots) * 100}%` }}
                  />
                </div>
              </div>

              {/* CTA button */}
              <button className="w-full py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-xl hover:from-green-600 hover:to-blue-700 transition-all duration-200 font-semibold shadow-lg shadow-green-500/20">
                {t('reserveSpot')}
              </button>
            </div>
          ))}
        </div>

        {/* View all button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-all duration-200 font-semibold">
            {t('viewFullSchedule')}
          </button>
        </div>
      </div>
    </section>
  );
}
