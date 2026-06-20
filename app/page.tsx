'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Features } from '@/components/features'
import { Faq } from '@/components/faq'
import { Cta } from '@/components/cta'
import { Footer } from '@/components/footer'
import { Onboarding } from '@/components/onboarding'

export default function Page() {
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [isOnboarded, setIsOnboarded] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const data = localStorage.getItem('scaffold_onboarding')
    if (data) {
      setIsOnboarded(true)
    }
  }, [])

  const launchApp = () => {
    if (isOnboarded) {
      router.push('/dashboard')
    } else {
      setShowOnboarding(true)
    }
  }

  const handleOnboardingComplete = () => {
    setIsOnboarded(true)
    setShowOnboarding(false)
    router.push('/dashboard')
  }

  if (showOnboarding) {
    return (
      <Onboarding 
        onComplete={handleOnboardingComplete} 
        onClose={() => setShowOnboarding(false)} 
      />
    )
  }

  return (
    <main className="w-full bg-[#0a0e27] min-h-screen overflow-x-hidden selection:bg-accent/30 selection:text-white">
      <Navbar launchApp={launchApp} />
      <Hero launchApp={launchApp} />
      <About />
      <Features />
      <Faq />
      <Cta launchApp={launchApp} />
      <Footer />
    </main>
  )
}



