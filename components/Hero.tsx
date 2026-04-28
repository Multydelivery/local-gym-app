'use client';

import { useTranslations } from 'next-intl';

export default function Hero() {
  const t = useTranslations('Hero');

  return (
    <section className="relative min-h-screen flex items-center pt-16 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-blue-500/10 pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-white space-y-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              {t('titlePart1')}{' '}
              <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                {t('titlePart2')}
              </span>{' '}
              {t('titlePart3')}
            </h1>
            
            <p className="text-xl text-zinc-300 max-w-2xl leading-relaxed">
              {t('description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full hover:from-green-600 hover:to-blue-700 transition-all duration-200 font-semibold text-lg shadow-2xl shadow-green-500/30">
                {t('bookAClass')}
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/20 transition-all duration-200 font-semibold text-lg border border-white/20">
                {t('viewWorkoutPlan')}
              </button>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                  50+
                </div>
                <div className="text-sm text-zinc-400">{t('weeklyClasses')}</div>
              </div>
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                  12k+
                </div>
                <div className="text-sm text-zinc-400">{t('activeMembers')}</div>
              </div>
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                  98%
                </div>
                <div className="text-sm text-zinc-400">{t('satisfaction')}</div>
              </div>
            </div>
          </div>

          {/* Right mockup */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-3xl p-8 shadow-2xl border border-zinc-700">
              {/* Mock app interface */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-700">
                  <div className="h-8 w-32 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg" />
                  <div className="flex gap-2">
                    <div className="h-8 w-8 bg-zinc-700 rounded-full" />
                    <div className="h-8 w-8 bg-zinc-700 rounded-full" />
                  </div>
                </div>
                
                <div className="bg-zinc-800 rounded-2xl p-6 border border-zinc-700">
                  <div className="h-6 w-48 bg-zinc-700 rounded mb-4" />
                  <div className="h-4 w-full bg-zinc-700 rounded mb-2" />
                  <div className="h-4 w-3/4 bg-zinc-700 rounded" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-xl p-4 border border-green-500/30">
                    <div className="h-12 w-12 bg-green-500 rounded-lg mb-3" />
                    <div className="h-4 w-24 bg-zinc-700 rounded" />
                  </div>
                  <div className="bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-xl p-4 border border-blue-500/30">
                    <div className="h-12 w-12 bg-blue-500 rounded-lg mb-3" />
                    <div className="h-4 w-24 bg-zinc-700 rounded" />
                  </div>
                </div>

                <div className="bg-zinc-800 rounded-2xl p-6 border border-zinc-700 space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-zinc-700 rounded-lg" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3 w-32 bg-zinc-700 rounded" />
                        <div className="h-2 w-20 bg-zinc-700 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                {t('liveDemo')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
