'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export default function Home() {
  // Try to use language context, fallback to default if not available
  let t = (key: string) => {
    const defaults: Record<string, string> = {
      'hero.title': 'Transform Your Fitness Journey',
      'hero.subtitle': 'Expert coaching, personalized plans, and community support'
    }
    return defaults[key] || key
  }
  
  try {
    const { t: translate } = useLanguage()
    t = translate
  } catch (error) {
    // Context not available, use defaults
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl md:text-7xl font-bold text-black dark:text-white mb-6">
          {t('hero.title')}
        </h1>
        <p className="text-xl text-black dark:text-white mb-8 max-w-2xl mx-auto">
          {t('hero.subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 rounded-xl shadow-lg hover:shadow-xl font-semibold text-lg transition-all duration-200 min-w-[180px]">
            {t('hero.cta.start')}
          </button>
          <button className="px-8 py-4 border-2 border-gray-300 text-black bg-white hover:bg-gray-50 hover:border-gray-400 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700 rounded-xl shadow-md hover:shadow-lg font-semibold text-lg transition-all duration-200 min-w-[180px]">
            {t('hero.cta.learn')}
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-black dark:text-white">
          {t('features.title')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              💪
            </div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">{t('features.coaching.title')}</h3>
            <p className="text-black dark:text-white">
              {t('features.coaching.desc')}
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              📱
            </div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">{t('features.plans.title')}</h3>
            <p className="text-black dark:text-white">
              {t('features.plans.desc')}
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              🌍
            </div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">{t('features.community.title')}</h3>
            <p className="text-black dark:text-white">
              {t('features.community.desc')}
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 rounded-2xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-12 text-black dark:text-white">
            {t('stats.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">1000+</div>
              <div className="text-black dark:text-white">{t('stats.members')}</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-black dark:text-white">{t('stats.courses')}</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
              <div className="text-black dark:text-white">{t('stats.success')}</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">3</div>
              <div className="text-black dark:text-white">{t('stats.languages')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20">
        <h2 className="text-4xl font-bold mb-6 text-black dark:text-white">
          {t('cta.title')}
        </h2>
        <p className="text-xl text-black dark:text-white mb-8 max-w-2xl mx-auto">
          {t('cta.subtitle')}
        </p>
        <button className="px-10 py-4 bg-yellow-400 text-black hover:bg-yellow-500 dark:bg-yellow-500 dark:hover:bg-yellow-600 rounded-xl shadow-lg hover:shadow-xl font-semibold text-lg transition-all duration-200">
          {t('cta.button')}
        </button>
      </section>
    </div>
  )
}
