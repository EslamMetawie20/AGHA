'use client'

import { useState, useRef, useEffect } from 'react'
import { useLanguage, type Language } from '@/contexts/LanguageContext'

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' }
  ]

  const currentLanguage = languages.find(lang => lang.code === language)

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-md text-black hover:text-blue-600 hover:bg-gray-100 dark:text-white dark:hover:text-blue-400 dark:hover:bg-gray-800 transition-colors flex items-center gap-2"
        aria-label={t('language.toggle')}
        title={t('language.toggle')}
      >
        <span className="text-lg">{currentLanguage?.flag}</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg min-w-[120px] z-50 end-0 dark:bg-gray-800 dark:border-gray-600">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code)
                setIsOpen(false)
              }}
              className={`w-full px-3 py-2 text-start text-black hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700 transition-colors flex items-center gap-2 ${
                lang.code === language ? 'bg-gray-100 dark:bg-gray-700' : ''
              }`}
            >
              <span className="text-lg">{lang.flag}</span>
              <span className="text-sm">{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}