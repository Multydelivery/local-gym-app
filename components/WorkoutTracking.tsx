'use client';

import { useTranslations } from 'next-intl';

export default function WorkoutTracking() {
  const t = useTranslations('WorkoutTracking');

  const stats = [
    {
      labelKey: 'stats.weeklyWorkouts.label',
      value: '12',
      changeKey: 'stats.weeklyWorkouts.change',
      icon: '🏋️',
      color: 'from-green-500 to-emerald-600',
      progress: 80,
    },
    {
      labelKey: 'stats.caloriesBurned.label',
      value: '4,250',
      changeKey: 'stats.caloriesBurned.change',
      icon: '🔥',
      color: 'from-orange-500 to-red-600',
      progress: 85,
    },
    {
      labelKey: 'stats.personalRecords.label',
      value: '23',
      changeKey: 'stats.personalRecords.change',
      icon: '🏆',
      color: 'from-yellow-500 to-orange-600',
      progress: 92,
    },
    {
      labelKey: 'stats.attendanceStreak.label',
      value: '18 days',
      changeKey: 'stats.attendanceStreak.change',
      icon: '⚡',
      color: 'from-blue-500 to-purple-600',
      progress: 72,
    },
  ];

  const recentWorkouts = [
    { exerciseKey: 'exercises.benchPress', sets: '4x8', weight: '185 lbs', dateKey: 'timeLabels.today' },
    { exerciseKey: 'exercises.squats', sets: '5x5', weight: '225 lbs', dateKey: 'timeLabels.yesterday' },
    { exerciseKey: 'exercises.deadlift', sets: '3x6', weight: '275 lbs', date: t('timeLabels.daysAgo', { count: 2 }) },
  ];

  return (
    <section id="tracking" className="py-20 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              {t('sectionTitle')}{' '}
              <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                {t('sectionTitleHighlight')}
              </span>
            </h2>
            <p className="text-xl text-zinc-300 mb-8 leading-relaxed">
              {t('description')}
            </p>

            {/* Recent workouts */}
            <div className="bg-zinc-800/50 backdrop-blur-sm rounded-2xl p-6 border border-zinc-700">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <span className="mr-2">📋</span>
                {t('recentWorkouts')}
              </h3>
              <div className="space-y-3">
                {recentWorkouts.map((workout, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-xl hover:bg-zinc-900 transition-colors"
                  >
                    <div>
                      <div className="font-semibold">{t(workout.exerciseKey as any)}</div>
                      <div className="text-sm text-zinc-400">{workout.sets} @ {workout.weight}</div>
                    </div>
                    <div className="text-sm text-zinc-500">{workout.date || t(workout.dateKey as any)}</div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-xl hover:from-green-600 hover:to-blue-700 transition-all duration-200 font-semibold">
                {t('logNewWorkout')}
              </button>
            </div>
          </div>

          {/* Right stats dashboard */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-zinc-800/50 backdrop-blur-sm rounded-2xl p-6 border border-zinc-700 hover:border-zinc-600 transition-all duration-300 group"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-3xl mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-zinc-400 mb-4">{t(stat.labelKey as any)}</div>
                
                {/* Progress bar */}
                <div className="mb-2">
                  <div className="w-full bg-zinc-700 rounded-full h-2 overflow-hidden">
                    <div
                      className={`bg-gradient-to-r ${stat.color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${stat.progress}%` }}
                    />
                  </div>
                </div>
                <div className="text-xs text-zinc-500">{t(stat.changeKey as any)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-3">{t('readyTitle')}</h3>
          <p className="text-zinc-300 mb-6 max-w-2xl mx-auto">
            {t('readyDescription')}
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full hover:from-green-600 hover:to-blue-700 transition-all duration-200 font-semibold shadow-2xl shadow-green-500/30">
            {t('startYourJourney')}
          </button>
        </div>
      </div>
    </section>
  );
}
