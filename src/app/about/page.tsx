'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import Image from 'next/image'

export default function AboutPage() {
  const { t, direction } = useLanguage()

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      {/* Page Header */}
      <section className="text-center py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-black dark:text-white mb-6">
          {t('about.title')}
        </h1>
        <p className="text-xl text-black dark:text-white max-w-3xl mx-auto">
          {t('about.subtitle')}
        </p>
      </section>

      {/* Founders Section */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-16 text-black dark:text-white">
          {t('about.founders.title')}
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Mahmoud Agha */}
          <div className={`flex flex-col items-center text-center lg:text-${direction === 'rtl' ? 'right' : 'left'} lg:items-${direction === 'rtl' ? 'end' : 'start'}`}>
            <div className="relative w-48 h-48 mb-6">
              {/* Placeholder for founder photo */}
              <div className="w-full h-full rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border-4 border-primary/10">
                <div className="text-6xl">👨‍💪</div>
              </div>
              {/* When real photo is available, use Image component: */}
              {/* <Image
                src="/founders/mahmoud-agha.jpg"
                alt="Mahmoud Agha"
                fill
                className="rounded-full object-cover"
              /> */}
            </div>
            
            <h3 className="text-2xl font-bold text-black dark:text-white mb-2">
              {t('about.founder1')}
            </h3>
            
            <div className="space-y-4 text-black dark:text-white max-w-md">
              <p>
                {t('about.founder1.bio1')}
              </p>
              <p>
                {t('about.founder1.bio2')}
              </p>
              <p>
                {t('about.founder1.bio3')}
              </p>
            </div>

            {/* Credentials/Certifications */}
            <div className="mt-6 space-y-2 text-sm text-black dark:text-white">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>{t('about.founder1.cert1')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>{t('about.founder1.cert2')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>{t('about.founder1.cert3')}</span>
              </div>
            </div>
          </div>

          {/* Eslam Metawie */}
          <div className={`flex flex-col items-center text-center lg:text-${direction === 'rtl' ? 'left' : 'right'} lg:items-${direction === 'rtl' ? 'start' : 'end'}`}>
            <div className="relative w-48 h-48 mb-6">
              {/* Placeholder for founder photo */}
              <div className="w-full h-full rounded-full bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center border-4 border-secondary/10">
                <div className="text-6xl">👨‍💻</div>
              </div>
              {/* When real photo is available, use Image component: */}
              {/* <Image
                src="/founders/eslam-metawie.jpg"
                alt="Eslam Metawie"
                fill
                className="rounded-full object-cover"
              /> */}
            </div>
            
            <h3 className="text-2xl font-bold text-black dark:text-white mb-2">
              {t('about.founder2')}
            </h3>
            
            <div className="space-y-4 text-black dark:text-white max-w-md">
              <p>
                {t('about.founder2.bio1')}
              </p>
              <p>
                {t('about.founder2.bio2')}
              </p>
              <p>
                {t('about.founder2.bio3')}
              </p>
            </div>

            {/* Technical Skills */}
            <div className="mt-6 space-y-2 text-sm text-black dark:text-white">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>{t('about.founder2.skill1')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>{t('about.founder2.skill2')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>{t('about.founder2.skill3')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 rounded-2xl">
        <div className="text-center max-w-4xl mx-auto px-8">
          <h2 className="text-3xl font-bold mb-8 text-black dark:text-white">{t('about.mission.title')}</h2>
          <p className="text-lg text-black dark:text-white leading-relaxed">
            {t('about.mission.desc')}
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="text-4xl">🎯</div>
              <h3 className="font-semibold text-black dark:text-white">{t('about.values.personalized.title')}</h3>
              <p className="text-sm text-black dark:text-white">
                {t('about.values.personalized.desc')}
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl">🌍</div>
              <h3 className="font-semibold text-black dark:text-white">{t('about.values.accessible.title')}</h3>
              <p className="text-sm text-black dark:text-white">
                {t('about.values.accessible.desc')}
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl">📈</div>
              <h3 className="font-semibold text-black dark:text-white">{t('about.values.results.title')}</h3>
              <p className="text-sm text-black dark:text-white">
                {t('about.values.results.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="text-center py-16">
        <h2 className="text-3xl font-bold mb-6 text-black dark:text-white">
          {t('about.cta.title')}
        </h2>
        <p className="text-lg text-black dark:text-white mb-8 max-w-2xl mx-auto">
          {t('about.cta.subtitle')}
        </p>
        <div className="flex gap-4 justify-center">
          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
            {t('about.cta.start')}
          </button>
          <button className="px-8 py-3 border border-gray-300 text-black dark:border-gray-600 dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-semibold">
            {t('about.cta.consult')}
          </button>
        </div>
      </section>
    </div>
  )
}