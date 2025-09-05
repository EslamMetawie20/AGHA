'use client'

import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { useAuth } from '@/contexts/AuthContext'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { NoSSR } from '@/components/NoSSR'

export function Header() {
  const { t, direction } = useLanguage()
  const { user, logout, isLoading } = useAuth()

  return (
    <header className="bg-card border-b border-border sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl text-primary">
            {t('app.name')}
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/" 
              className="text-foreground hover:text-primary transition-colors"
            >
              {t('nav.home')}
            </Link>
            <Link 
              href="/courses" 
              className="text-foreground hover:text-primary transition-colors"
            >
              {t('nav.courses')}
            </Link>
            <Link 
              href="/about" 
              className="text-foreground hover:text-primary transition-colors"
            >
              {t('nav.about')}
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <NoSSR>
              <ThemeToggle />
              <LanguageToggle />
            </NoSSR>
            
            {/* Auth buttons */}
            <NoSSR>
              <div className="flex items-center gap-2 ml-4">
                {!isLoading && user ? (
                  <>
                    <Link
                      href="/dashboard"
                      className="px-4 py-2 text-primary hover:bg-primary/10 rounded-md transition-colors"
                    >
                      {t('nav.dashboard')}
                    </Link>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        {user.name}
                      </span>
                      <button
                        onClick={logout}
                        className="px-4 py-2 bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-md transition-colors text-sm"
                      >
                        Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="px-4 py-2 text-primary hover:bg-primary/10 rounded-md transition-colors"
                    >
                      {t('nav.login')}
                    </Link>
                    <Link
                      href="/register"
                      className="px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md transition-colors"
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </NoSSR>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 rounded-md hover:bg-secondary/10 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}