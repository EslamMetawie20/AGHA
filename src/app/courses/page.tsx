'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export default function CoursesPage() {
  const { t } = useLanguage()
  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      {/* Page Header */}
      <section className="text-center py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-black dark:text-white mb-6">
          {t('courses.title')}
        </h1>
        <p className="text-xl !text-black dark:!text-white max-w-3xl mx-auto">
          {t('courses.subtitle')}
        </p>
      </section>

      {/* Coming Soon Notice */}
      <section className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-2xl p-8 text-center">
          <div className="text-6xl mb-4">🚀</div>
          <h2 className="text-3xl font-bold text-black dark:text-white mb-4">
            {t('courses.coming.title')}
          </h2>
          <p className="text-lg text-black dark:text-white mb-6 max-w-2xl mx-auto">
            {t('courses.coming.desc')}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto text-left">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="text-3xl mb-3">💪</div>
              <h3 className="font-semibold text-black dark:text-white mb-2">{t('courses.strength.title')}</h3>
              <p className="text-black dark:text-white text-sm">
                {t('courses.strength.desc')}
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="text-3xl mb-3">🏃‍♂️</div>
              <h3 className="font-semibold text-black dark:text-white mb-2">{t('courses.cardio.title')}</h3>
              <p className="text-black dark:text-white text-sm">
                {t('courses.cardio.desc')}
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="text-3xl mb-3">🧘‍♀️</div>
              <h3 className="font-semibold text-black dark:text-white mb-2">{t('courses.flexibility.title')}</h3>
              <p className="text-black dark:text-white text-sm">
                {t('courses.flexibility.desc')}
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="text-3xl mb-3">🍎</div>
              <h3 className="font-semibold text-black dark:text-white mb-2">{t('courses.nutrition.title')}</h3>
              <p className="text-black dark:text-white text-sm">
                {t('courses.nutrition.desc')}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-black dark:text-white mb-4">
              {t('courses.waitlist.question')}
            </p>
            <button className="bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 px-10 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200">
              {t('courses.waitlist.button')}
            </button>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-black dark:text-white">
          {t('courses.what.title')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">{t('courses.expert.title')}</h3>
            <p className="text-black dark:text-white">
              {t('courses.expert.desc')}
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">{t('courses.progressive.title')}</h3>
            <p className="text-black dark:text-white">
              {t('courses.progressive.desc')}
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">{t('courses.personalized.title')}</h3>
            <p className="text-black dark:text-white">
              {t('courses.personalized.desc')}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}