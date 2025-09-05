'use client'

import { createContext, useContext, useEffect, useState } from 'react'

export type Language = 'ar' | 'en' | 'de'
export type Direction = 'rtl' | 'ltr'

interface LanguageContextType {
  language: Language
  direction: Direction
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

// Complete translations for the entire app
const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.courses': 'Courses',
    'nav.about': 'About',
    'nav.login': 'Login',
    'nav.dashboard': 'Dashboard',
    
    // UI
    'theme.toggle': 'Toggle theme',
    'language.toggle': 'Language',
    'register': 'Register',
    
    // App branding
    'app.name': 'AGHA',
    
    // Hero section
    'hero.title': 'Transform Your Fitness Journey',
    'hero.subtitle': 'Expert coaching, personalized plans, and community support',
    'hero.cta.start': '🚀 Get Started',
    'hero.cta.learn': '📚 Learn More',
    
    // Features section
    'features.title': 'Why Choose AGHA?',
    'features.coaching.title': 'Expert Coaching',
    'features.coaching.desc': 'Learn from experienced trainers with personalized guidance.',
    'features.plans.title': 'Adaptive Plans',
    'features.plans.desc': 'Workout and nutrition plans that adapt to your progress.',
    'features.community.title': 'Global Community',
    'features.community.desc': 'Connect with fitness enthusiasts worldwide in multiple languages.',
    
    // Stats section
    'stats.title': 'Transform Your Life',
    'stats.members': 'Active Members',
    'stats.courses': 'Video Courses',
    'stats.success': 'Success Rate',
    'stats.languages': 'Languages',
    
    // CTA section
    'cta.title': 'Ready to Start Your Journey?',
    'cta.subtitle': 'Join thousands of members who have transformed their lives with AGHA.',
    'cta.button': '✨ Start Your Free Trial',
    
    // About page
    'about.title': 'About Us',
    'about.subtitle': 'Meet the passionate team behind AGHA, dedicated to transforming your fitness journey through expert guidance, cutting-edge technology, and unwavering support.',
    'about.founders.title': 'Our Founders',
    'about.founder1': 'Mahmoud Agha',
    'about.founder2': 'Eslam Metawie',
    'about.founder1.bio1': 'With over 10 years of experience in fitness training and nutrition coaching, Mahmoud has helped thousands of people transform their lives through sustainable fitness and nutrition practices.',
    'about.founder1.bio2': 'His expertise spans strength training, bodybuilding, weight management, and sports nutrition. Mahmoud believes in creating personalized approaches that fit each individual\'s lifestyle and goals.',
    'about.founder1.bio3': 'Certified in multiple fitness disciplines, he brings both scientific knowledge and practical experience to help members achieve lasting results.',
    'about.founder1.cert1': 'Certified Personal Trainer (CPT)',
    'about.founder1.cert2': 'Sports Nutrition Specialist',
    'about.founder1.cert3': '10+ Years Training Experience',
    'about.founder2.bio1': 'A passionate full-stack developer with expertise in modern web technologies, Eslam brings the technical vision to life at AGHA. He specializes in creating intuitive, accessible, and scalable platforms.',
    'about.founder2.bio2': 'With a deep understanding of user experience and multilingual applications, Eslam ensures that AGHA serves users across different cultures and languages seamlessly.',
    'about.founder2.bio3': 'His commitment to clean code, performance optimization, and user-centered design makes AGHA both powerful and easy to use.',
    'about.founder2.skill1': 'Full-Stack Development',
    'about.founder2.skill2': 'React, Next.js, TypeScript',
    'about.founder2.skill3': 'Multilingual Applications',
    'about.mission.title': 'Our Mission',
    'about.mission.desc': 'At AGHA, we believe fitness and nutrition should be accessible to everyone, regardless of language, location, or experience level. Our mission is to break down barriers and provide personalized, expert-guided fitness solutions that adapt to your unique needs and lifestyle.',
    'about.values.personalized.title': 'Personalized',
    'about.values.personalized.desc': 'Every plan is tailored to your goals, preferences, and lifestyle',
    'about.values.accessible.title': 'Accessible',
    'about.values.accessible.desc': 'Available in multiple languages with culturally aware content',
    'about.values.results.title': 'Results-Driven',
    'about.values.results.desc': 'Focus on sustainable, long-term transformation',
    'about.cta.title': 'Ready to Transform Your Life?',
    'about.cta.subtitle': 'Join our growing community and start your personalized fitness journey today.',
    'about.cta.start': 'Get Started Now',
    'about.cta.consult': 'Book a Consultation',
    
    // Courses page
    'courses.title': 'Fitness Courses',
    'courses.subtitle': 'Transform your body and mind with expert-designed fitness courses from Mahmoud Agha. From beginner-friendly routines to advanced training programs, find the perfect course for your fitness journey.',
    'courses.coming.title': 'Courses Coming Soon!',
    'courses.coming.desc': 'Our comprehensive fitness course library is currently being developed. Soon you\'ll have access to:',
    'courses.strength.title': 'Strength Training',
    'courses.strength.desc': 'Build muscle and strength with progressive workouts designed for all experience levels.',
    'courses.cardio.title': 'Cardio & Conditioning',
    'courses.cardio.desc': 'Improve cardiovascular health and endurance with dynamic training routines.',
    'courses.flexibility.title': 'Flexibility & Recovery',
    'courses.flexibility.desc': 'Enhance mobility, prevent injuries, and optimize recovery with targeted stretching.',
    'courses.nutrition.title': 'Nutrition Fundamentals',
    'courses.nutrition.desc': 'Learn the science of nutrition and create sustainable meal plans for your goals.',
    'courses.waitlist.question': 'Want to be notified when courses are available?',
    'courses.waitlist.button': '🎯 Join Waitlist',
    'courses.what.title': 'What to Expect from AGHA Courses',
    'courses.expert.title': 'Expert Instruction',
    'courses.expert.desc': 'Learn from Mahmoud Agha\'s years of experience training athletes and fitness enthusiasts.',
    'courses.progressive.title': 'Progressive Structure',
    'courses.progressive.desc': 'Each course is carefully structured to build your skills and strength progressively.',
    'courses.personalized.title': 'Personalized Approach',
    'courses.personalized.desc': 'Courses adapt to your experience level, available equipment, and fitness goals.',
    
    // Footer
    'footer.quicklinks': 'Quick Links',
    'footer.support': 'Support',
    'footer.legal': 'Legal',
    'footer.help': 'Help Center',
    'footer.contact': 'Contact Us',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.disclaimer': 'Medical Disclaimer',
    'footer.copyright': '© 2024 AGHA. All rights reserved.',
    'footer.medical': 'This platform provides general fitness and nutrition information and is not intended as medical advice. Always consult with healthcare professionals before starting any fitness or nutrition program.',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.courses': 'الكورسات',
    'nav.about': 'من نحن',
    'nav.login': 'تسجيل الدخول',
    'nav.dashboard': 'لوحة التحكم',
    
    // UI
    'theme.toggle': 'تبديل المظهر',
    'language.toggle': 'اللغة',
    'register': 'إنشاء حساب',
    
    // App branding
    'app.name': 'أغا',
    
    // Hero section
    'hero.title': 'حوّل رحلة لياقتك البدنية',
    'hero.subtitle': 'تدريب خبير وخطط مخصصة ودعم المجتمع',
    'hero.cta.start': '🚀 ابدأ الآن',
    'hero.cta.learn': '📚 تعلم المزيد',
    
    // Features section
    'features.title': 'لماذا تختار أغا؟',
    'features.coaching.title': 'تدريب متخصص',
    'features.coaching.desc': 'تعلم من مدربين ذوي خبرة مع إرشاد شخصي.',
    'features.plans.title': 'خطط متكيفة',
    'features.plans.desc': 'خطط تمارين وتغذية تتكيف مع تقدمك.',
    'features.community.title': 'مجتمع عالمي',
    'features.community.desc': 'تواصل مع عشاق اللياقة البدنية في جميع أنحاء العالم بعدة لغات.',
    
    // Stats section
    'stats.title': 'حوّل حياتك',
    'stats.members': 'عضو نشط',
    'stats.courses': 'كورس فيديو',
    'stats.success': 'معدل النجاح',
    'stats.languages': 'لغة',
    
    // CTA section
    'cta.title': 'هل أنت مستعد لبدء رحلتك؟',
    'cta.subtitle': 'انضم إلى الآلاف من الأعضاء الذين غيروا حياتهم مع أغا.',
    'cta.button': '✨ ابدأ تجربتك المجانية',
    
    // About page
    'about.title': 'من نحن',
    'about.subtitle': 'تعرف على الفريق المتحمس وراء أغا، المكرس لتحويل رحلة لياقتك البدنية من خلال الإرشاد المتخصص والتكنولوجيا المتطورة والدعم الثابت.',
    'about.founders.title': 'مؤسسونا',
    'about.founder1': 'محمود أغا',
    'about.founder2': 'إسلام متاوي',
    'about.founder1.bio1': 'بخبرة تزيد عن 10 سنوات في التدريب البدني والتدريب على التغذية، ساعد محمود آلاف الأشخاص على تحويل حياتهم من خلال ممارسات اللياقة البدنية والتغذية المستدامة.',
    'about.founder1.bio2': 'تشمل خبرته تدريب القوة وكمال الأجسام وإدارة الوزن والتغذية الرياضية. يؤمن محمود بإنشاء نُهج شخصية تناسب نمط حياة كل فرد وأهدافه.',
    'about.founder1.bio3': 'حاصل على شهادات في تخصصات لياقة متعددة، يجمع بين المعرفة العلمية والخبرة العملية لمساعدة الأعضاء على تحقيق نتائج دائمة.',
    'about.founder1.cert1': 'مدرب شخصي معتمد',
    'about.founder1.cert2': 'أخصائي التغذية الرياضية',
    'about.founder1.cert3': 'خبرة تدريبية لأكثر من 10 سنوات',
    'about.founder2.bio1': 'مطور متكامل متحمس بخبرة في تقنيات الويب الحديثة، يحقق إسلام الرؤية التقنية في أغا. يتخصص في إنشاء منصات بديهية ومتاحة وقابلة للتوسع.',
    'about.founder2.bio2': 'مع فهم عميق لتجربة المستخدم والتطبيقات متعددة اللغات، يضمن إسلام أن أغا يخدم المستخدمين عبر الثقافات واللغات المختلفة بسلاسة.',
    'about.founder2.bio3': 'التزامه بالكود النظيف وتحسين الأداء والتصميم المتمحور حول المستخدم يجعل أغا قويًا وسهل الاستخدام.',
    'about.founder2.skill1': 'تطوير متكامل',
    'about.founder2.skill2': 'React, Next.js, TypeScript',
    'about.founder2.skill3': 'التطبيقات متعددة اللغات',
    'about.mission.title': 'مهمتنا',
    'about.mission.desc': 'في أغا، نؤمن أن اللياقة البدنية والتغذية يجب أن تكون متاحة للجميع، بغض النظر عن اللغة أو الموقع أو مستوى الخبرة. مهمتنا هي كسر الحواجز وتوفير حلول لياقة مخصصة يرشدها الخبراء وتتكيف مع احتياجاتك ونمط حياتك الفريد.',
    'about.values.personalized.title': 'مخصص',
    'about.values.personalized.desc': 'كل خطة مصممة خصيصًا لأهدافك وتفضيلاتك ونمط حياتك',
    'about.values.accessible.title': 'متاح',
    'about.values.accessible.desc': 'متوفر بعدة لغات مع محتوى مناسب ثقافيًا',
    'about.values.results.title': 'موجه للنتائج',
    'about.values.results.desc': 'التركيز على التحول المستدام طويل المدى',
    'about.cta.title': 'هل أنت مستعد لتحويل حياتك؟',
    'about.cta.subtitle': 'انضم إلى مجتمعنا المتنامي وابدأ رحلة لياقتك الشخصية اليوم.',
    'about.cta.start': 'ابدأ الآن',
    'about.cta.consult': 'احجز استشارة',
    
    // Courses page
    'courses.title': 'كورسات اللياقة البدنية',
    'courses.subtitle': 'حوّل جسدك وعقلك مع كورسات اللياقة البدنية المصممة من الخبراء من محمود أغا. من الروتين الملائم للمبتدئين إلى برامج التدريب المتقدمة، اعثر على الكورس المثالي لرحلة لياقتك.',
    'courses.coming.title': 'الكورسات قادمة قريبًا!',
    'courses.coming.desc': 'مكتبة كورسات اللياقة البدنية الشاملة لدينا قيد التطوير حاليًا. قريبًا ستحصل على وصول إلى:',
    'courses.strength.title': 'تدريب القوة',
    'courses.strength.desc': 'بناء العضلات والقوة مع تمارين تدريجية مصممة لجميع مستويات الخبرة.',
    'courses.cardio.title': 'الكارديو واللياقة',
    'courses.cardio.desc': 'تحسين صحة القلب والأوعية الدموية والتحمل مع روتين تدريبي ديناميكي.',
    'courses.flexibility.title': 'المرونة والتعافي',
    'courses.flexibility.desc': 'تعزيز الحركة ومنع الإصابات وتحسين التعافي مع تمديد مستهدف.',
    'courses.nutrition.title': 'أساسيات التغذية',
    'courses.nutrition.desc': 'تعلم علم التغذية وإنشاء خطط وجبات مستدامة لأهدافك.',
    'courses.waitlist.question': 'تريد أن يتم إشعارك عندما تصبح الكورسات متاحة؟',
    'courses.waitlist.button': '🎯 انضم لقائمة الانتظار',
    'courses.what.title': 'ما يمكن توقعه من كورسات أغا',
    'courses.expert.title': 'تعليم متخصص',
    'courses.expert.desc': 'تعلم من سنوات خبرة محمود أغا في تدريب الرياضيين وعشاق اللياقة البدنية.',
    'courses.progressive.title': 'هيكل تدريجي',
    'courses.progressive.desc': 'كل كورس منظم بعناية لبناء مهاراتك وقوتك تدريجيًا.',
    'courses.personalized.title': 'نهج شخصي',
    'courses.personalized.desc': 'تتكيف الكورسات مع مستوى خبرتك والمعدات المتاحة وأهداف لياقتك.',
    
    // Footer
    'footer.quicklinks': 'روابط سريعة',
    'footer.support': 'الدعم',
    'footer.legal': 'قانوني',
    'footer.help': 'مركز المساعدة',
    'footer.contact': 'اتصل بنا',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    'footer.disclaimer': 'إخلاء مسؤولية طبية',
    'footer.copyright': '© 2024 أغا. جميع الحقوق محفوظة.',
    'footer.medical': 'توفر هذه المنصة معلومات عامة عن اللياقة البدنية والتغذية وليس المقصود منها أن تكون نصيحة طبية. استشر دائمًا مقدمي الرعاية الصحية قبل البدء في أي برنامج لياقة بدنية أو تغذية.',
  },
  de: {
    // Navigation
    'nav.home': 'Startseite',
    'nav.courses': 'Kurse',
    'nav.about': 'Über uns',
    'nav.login': 'Anmelden',
    'nav.dashboard': 'Dashboard',
    
    // UI
    'theme.toggle': 'Design wechseln',
    'language.toggle': 'Sprache',
    'register': 'Registrieren',
    
    // App branding
    'app.name': 'AGHA',
    
    // Hero section
    'hero.title': 'Verwandeln Sie Ihre Fitness-Reise',
    'hero.subtitle': 'Expertencoaching, personalisierte Pläne und Community-Support',
    'hero.cta.start': '🚀 Jetzt starten',
    'hero.cta.learn': '📚 Mehr erfahren',
    
    // Features section
    'features.title': 'Warum AGHA wählen?',
    'features.coaching.title': 'Expertencoaching',
    'features.coaching.desc': 'Lernen Sie von erfahrenen Trainern mit persönlicher Betreuung.',
    'features.plans.title': 'Anpassbare Pläne',
    'features.plans.desc': 'Trainings- und Ernährungspläne, die sich an Ihren Fortschritt anpassen.',
    'features.community.title': 'Globale Gemeinschaft',
    'features.community.desc': 'Verbinden Sie sich mit Fitness-Enthusiasten weltweit in mehreren Sprachen.',
    
    // Stats section
    'stats.title': 'Verwandeln Sie Ihr Leben',
    'stats.members': 'Aktive Mitglieder',
    'stats.courses': 'Video-Kurse',
    'stats.success': 'Erfolgsrate',
    'stats.languages': 'Sprachen',
    
    // CTA section
    'cta.title': 'Bereit, Ihre Reise zu beginnen?',
    'cta.subtitle': 'Schließen Sie sich Tausenden von Mitgliedern an, die ihr Leben mit AGHA verwandelt haben.',
    'cta.button': '✨ Kostenlose Testversion starten',
    
    // About page
    'about.title': 'Über uns',
    'about.subtitle': 'Lernen Sie das leidenschaftliche Team hinter AGHA kennen, das sich der Verwandlung Ihrer Fitness-Reise durch Expertenberatung, modernste Technologie und unerschütterliche Unterstützung widmet.',
    'about.founders.title': 'Unsere Gründer',
    'about.founder1': 'Mahmoud Agha',
    'about.founder2': 'Eslam Metawie',
    'about.founder1.bio1': 'Mit über 10 Jahren Erfahrung im Fitness-Training und Ernährungscoaching hat Mahmoud Tausenden von Menschen geholfen, ihr Leben durch nachhaltige Fitness- und Ernährungspraktiken zu verwandeln.',
    'about.founder1.bio2': 'Seine Expertise umfasst Krafttraining, Bodybuilding, Gewichtsmanagement und Sporternährung. Mahmoud glaubt daran, personalisierte Ansätze zu schaffen, die zu jedem individuellen Lebensstil und Zielen passen.',
    'about.founder1.bio3': 'Zertifiziert in mehreren Fitness-Disziplinen, bringt er sowohl wissenschaftliches Wissen als auch praktische Erfahrung mit, um Mitgliedern zu dauerhaften Ergebnissen zu verhelfen.',
    'about.founder1.cert1': 'Zertifizierter Personal Trainer (CPT)',
    'about.founder1.cert2': 'Sporternährungs-Spezialist',
    'about.founder1.cert3': '10+ Jahre Trainingserfahrung',
    'about.founder2.bio1': 'Ein leidenschaftlicher Full-Stack-Entwickler mit Expertise in modernen Web-Technologien, Eslam erweckt die technische Vision bei AGHA zum Leben. Er spezialisiert sich auf die Erstellung intuitiver, zugänglicher und skalierbarer Plattformen.',
    'about.founder2.bio2': 'Mit einem tiefen Verständnis für Benutzererfahrung und mehrsprachige Anwendungen stellt Eslam sicher, dass AGHA Benutzer verschiedener Kulturen und Sprachen nahtlos bedient.',
    'about.founder2.bio3': 'Sein Engagement für sauberen Code, Leistungsoptimierung und benutzerzentriertes Design macht AGHA sowohl leistungsstark als auch einfach zu bedienen.',
    'about.founder2.skill1': 'Full-Stack-Entwicklung',
    'about.founder2.skill2': 'React, Next.js, TypeScript',
    'about.founder2.skill3': 'Mehrsprachige Anwendungen',
    'about.mission.title': 'Unsere Mission',
    'about.mission.desc': 'Bei AGHA glauben wir, dass Fitness und Ernährung für jeden zugänglich sein sollten, unabhängig von Sprache, Standort oder Erfahrungsniveau. Unsere Mission ist es, Barrieren abzubauen und personalisierte, expertengeleitete Fitness-Lösungen anzubieten, die sich an Ihre einzigartigen Bedürfnisse und Ihren Lebensstil anpassen.',
    'about.values.personalized.title': 'Personalisiert',
    'about.values.personalized.desc': 'Jeder Plan ist auf Ihre Ziele, Vorlieben und Ihren Lebensstil zugeschnitten',
    'about.values.accessible.title': 'Zugänglich',
    'about.values.accessible.desc': 'Verfügbar in mehreren Sprachen mit kulturell bewussten Inhalten',
    'about.values.results.title': 'Ergebnisorientiert',
    'about.values.results.desc': 'Fokus auf nachhaltige, langfristige Transformation',
    'about.cta.title': 'Bereit, Ihr Leben zu verwandeln?',
    'about.cta.subtitle': 'Treten Sie unserer wachsenden Community bei und beginnen Sie noch heute Ihre personalisierte Fitness-Reise.',
    'about.cta.start': 'Jetzt starten',
    'about.cta.consult': 'Beratung buchen',
    
    // Courses page
    'courses.title': 'Fitness-Kurse',
    'courses.subtitle': 'Verwandeln Sie Körper und Geist mit expertendesignten Fitness-Kursen von Mahmoud Agha. Von anfängerfreundlichen Routinen bis zu fortgeschrittenen Trainingsprogrammen, finden Sie den perfekten Kurs für Ihre Fitness-Reise.',
    'courses.coming.title': 'Kurse kommen bald!',
    'courses.coming.desc': 'Unsere umfassende Fitness-Kursbibliothek wird derzeit entwickelt. Bald haben Sie Zugang zu:',
    'courses.strength.title': 'Krafttraining',
    'courses.strength.desc': 'Bauen Sie Muskeln und Kraft mit progressiven Workouts auf, die für alle Erfahrungsstufen entwickelt wurden.',
    'courses.cardio.title': 'Cardio & Kondition',
    'courses.cardio.desc': 'Verbessern Sie die Herz-Kreislauf-Gesundheit und Ausdauer mit dynamischen Trainingsroutinen.',
    'courses.flexibility.title': 'Flexibilität & Erholung',
    'courses.flexibility.desc': 'Verbessern Sie die Beweglichkeit, verhindern Sie Verletzungen und optimieren Sie die Erholung mit gezieltem Stretching.',
    'courses.nutrition.title': 'Ernährungsgrundlagen',
    'courses.nutrition.desc': 'Lernen Sie die Wissenschaft der Ernährung und erstellen Sie nachhaltige Mahlzeitenpläne für Ihre Ziele.',
    'courses.waitlist.question': 'Möchten Sie benachrichtigt werden, wenn Kurse verfügbar sind?',
    'courses.waitlist.button': '🎯 Warteliste beitreten',
    'courses.what.title': 'Was Sie von AGHA-Kursen erwarten können',
    'courses.expert.title': 'Expertenunterricht',
    'courses.expert.desc': 'Lernen Sie aus Mahmoud Aghas jahrelanger Erfahrung im Training von Athleten und Fitness-Enthusiasten.',
    'courses.progressive.title': 'Progressive Struktur',
    'courses.progressive.desc': 'Jeder Kurs ist sorgfältig strukturiert, um Ihre Fähigkeiten und Kraft progressiv aufzubauen.',
    'courses.personalized.title': 'Personalisierter Ansatz',
    'courses.personalized.desc': 'Kurse passen sich an Ihr Erfahrungsniveau, verfügbare Ausrüstung und Fitness-Ziele an.',
    
    // Footer
    'footer.quicklinks': 'Quick Links',
    'footer.support': 'Support',
    'footer.legal': 'Rechtliches',
    'footer.help': 'Hilfezentrum',
    'footer.contact': 'Kontakt',
    'footer.privacy': 'Datenschutzrichtlinie',
    'footer.terms': 'Nutzungsbedingungen',
    'footer.disclaimer': 'Medizinischer Haftungsausschluss',
    'footer.copyright': '© 2024 AGHA. Alle Rechte vorbehalten.',
    'footer.medical': 'Diese Plattform bietet allgemeine Fitness- und Ernährungsinformationen und ist nicht als medizinische Beratung gedacht. Konsultieren Sie immer Gesundheitsfachkräfte, bevor Sie ein Fitness- oder Ernährungsprogramm beginnen.',
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const [mounted, setMounted] = useState(false)

  const direction: Direction = language === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    setMounted(true)
    const savedLanguage = localStorage.getItem('agha-language') as Language
    if (savedLanguage) {
      setLanguage(savedLanguage)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('agha-language', language)
      document.documentElement.setAttribute('lang', language)
      document.documentElement.setAttribute('dir', direction)
    }
  }, [language, direction, mounted])

  const t = (key: string): string => {
    return translations[language]?.[key as keyof typeof translations['en']] || key
  }

  // Always provide the context, even when not mounted
  return (
    <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}