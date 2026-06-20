import { HugeiconsIcon } from '@hugeicons/react'
import { GithubIcon } from '@hugeicons/core-free-icons'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.05] bg-[#070b20]/60 py-16 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Main top footer layout */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          {/* Left branding */}
          <div className="space-y-4 max-w-sm">
            <span className="font-display text-xl font-bold tracking-tight text-foreground">
              Scaffold
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The vibe coder's toolkit. <br />
              Built on 0G decentralized storage.
            </p>
          </div>

          {/* Right links */}
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div className="space-y-3">
              <a href="#features" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors font-mono">
                Features
              </a>
              <a href="#" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors font-mono">
                Registry
              </a>
            </div>
            <div className="space-y-3">
              <a href="#faq" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors font-mono">
                Docs
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors font-mono"
              >
                <HugeiconsIcon icon={GithubIcon} size={14} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Separator line */}
        <div className="h-px bg-white/[0.04] w-full" />

        {/* Bottom copyright details */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/30">
          <span>&copy; 2026 Scaffold</span>
          <span className="text-right hover:text-accent transition-colors cursor-pointer">
            Built for Zero Cup
          </span>
        </div>
      </div>
    </footer>
  )
}

