'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { NoSSR } from '@/components/NoSSR'
import { useLanguage } from '@/contexts/LanguageContext'

export function SimpleHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  // Try to use language context, fallback to default if not available
  let t = (key: string) => key // Default fallback
  let appName = 'AGHA'
  
  try {
    const { t: translate } = useLanguage()
    t = translate
    appName = translate('app.name')
  } catch (error) {
    // Context not available, use defaults
  }

  return (
    <header className="bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl text-black hover:text-blue-600 dark:text-white dark:hover:text-gray-200">
            {appName}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              {t('nav.home') || 'Home'}
            </Link>
            <Link 
              href="/courses" 
              className="text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              {t('nav.courses') || 'Courses'}
            </Link>
            <Link 
              href="/about" 
              className="text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              {t('nav.about') || 'About'}
            </Link>
          </nav>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme and Language Controls */}
            <NoSSR>
              <div className="flex items-center space-x-2">
                <ThemeToggle />
                <LanguageToggle />
              </div>
            </NoSSR>
            
            {/* Auth Buttons */}
            <div className="flex items-center space-x-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  {t('nav.login') || 'Login'}
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm">
                  {t('register')}
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200 dark:border-gray-800">
              <Link
                href="/"
                className="block px-3 py-2 rounded-md text-base font-medium text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.home') || 'Home'}
              </Link>
              <Link
                href="/courses"
                className="block px-3 py-2 rounded-md text-base font-medium text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.courses') || 'Courses'}
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 rounded-md text-base font-medium text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.about') || 'About'}
              </Link>
              <div className="pt-4 pb-3 border-t border-gray-200 dark:border-gray-800">
                {/* Mobile Theme and Language Controls */}
                <NoSSR>
                  <div className="flex items-center justify-center space-x-4 mb-4">
                    <ThemeToggle />
                    <LanguageToggle />
                  </div>
                </NoSSR>
                
                {/* Mobile Auth Links */}
                <div className="space-y-1">
                  <Link
                    href="/login"
                    className="block px-3 py-2 rounded-md text-base font-medium text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('nav.login') || 'Login'}
                  </Link>
                  <Link
                    href="/register"
                    className="block px-3 py-2 rounded-md text-base font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('register')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}