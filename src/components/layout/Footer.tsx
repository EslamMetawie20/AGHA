'use client'

import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-white border-t border-gray-200 dark:bg-black dark:border-gray-800 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-bold text-xl text-black dark:text-white">
              {t('app.name')}
            </h3>
            <p className="text-black dark:text-white">
              {t('hero.subtitle')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-black dark:text-white">{t('footer.quicklinks')}</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('nav.home')}
              </Link>
              <Link href="/courses" className="block text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('nav.courses')}
              </Link>
              <Link href="/about" className="block text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('nav.about')}
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="font-semibold text-black dark:text-white">{t('footer.support')}</h4>
            <div className="space-y-2">
              <Link href="/help" className="block text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('footer.help')}
              </Link>
              <Link href="/contact" className="block text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('footer.contact')}
              </Link>
              <Link href="/privacy" className="block text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('footer.privacy')}
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="font-semibold text-black dark:text-white">{t('footer.legal')}</h4>
            <div className="space-y-2">
              <Link href="/terms" className="block text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('footer.terms')}
              </Link>
              <Link href="/disclaimer" className="block text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('footer.disclaimer')}
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center text-black dark:text-white">
          <p>{t('footer.copyright')}</p>
          <p className="mt-2 text-sm">
            {t('footer.medical')}
          </p>
        </div>
      </div>
    </footer>
  )
}