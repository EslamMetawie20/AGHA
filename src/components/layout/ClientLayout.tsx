'use client'

import { SimpleHeader } from "@/components/layout/SimpleHeader"
import { Footer } from "@/components/layout/Footer"

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SimpleHeader />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  )
}