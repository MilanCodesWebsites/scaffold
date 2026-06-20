'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Grid3X3Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'

interface NavbarProps {
  launchApp: () => void
}

export function Navbar({ launchApp }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0e27]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5 group cursor-pointer">
          <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/15">
            <HugeiconsIcon icon={Grid3X3Icon} size={18} className="text-accent transition-transform duration-500 group-hover:rotate-45" />
            <div className="absolute inset-0 rounded-lg bg-accent/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            Scaffold
          </span>
        </div>

        {/* Center nav links */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group py-1">
            Features
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
          </a>
          <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group py-1">
            Why Scaffold
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
          </a>
          <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group py-1">
            Docs
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
          </a>
        </div>

        {/* CTA Button */}
        <button 
          onClick={launchApp}
          className="flex items-center gap-1.5 px-5 py-2 rounded-full bg-accent/10 border border-accent/30 text-xs font-semibold tracking-wider text-accent uppercase hover:bg-accent hover:text-background hover:border-accent transition-all duration-300 shadow-[0_0_15px_rgba(0,255,153,0.1)] hover:shadow-[0_0_20px_rgba(0,255,153,0.3)]"
        >
          <span>Launch app</span>
          <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
        </button>
      </div>
    </nav>
  )
}

