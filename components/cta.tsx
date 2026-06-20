import { HugeiconsIcon } from '@hugeicons/react'
import { Wallet01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'

interface CtaProps {
  launchApp: () => void
}

export function Cta({ launchApp }: CtaProps) {
  return (
    <section className="relative py-32 px-6 overflow-hidden bg-[#0a0e27]">
      {/* Decorative Grid and Glowing Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] rounded-full bg-accent/[0.04] blur-[100px] -z-10" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:3rem_3rem]" />

      <div className="max-w-5xl mx-auto">
        <div className="relative p-12 md:p-20 rounded-3xl border border-white/[0.08] bg-[#0d122e]/40 backdrop-blur-md overflow-hidden text-center space-y-8 shadow-[0_10px_50px_rgba(0,0,0,0.4)]">
          
          <div className="space-y-4 max-w-2xl mx-auto relative z-10">
            <h2 className="font-display text-4xl md:text-6xl font-extrabold text-foreground tracking-tight leading-tight">
              Start building with <br />
              <span className="text-accent">
                a memory.
              </span>
            </h2>
            
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Connect your wallet. Paste your first piece of code. <br className="hidden sm:inline" />
              Get a permanent review in under 30 seconds.
            </p>
          </div>

          {/* Action button */}
          <div className="relative z-10 flex flex-col items-center gap-4 pt-4">
            <button 
              onClick={launchApp}
              className="flex items-center gap-2.5 px-8 py-4 rounded-full bg-accent text-[#0a0e27] font-semibold text-sm hover:bg-accent/90 hover:scale-[1.02] transition-all duration-300 shadow-[0_8px_30px_rgba(0,255,153,0.3)]"
            >
              <HugeiconsIcon icon={Wallet01Icon} size={18} />
              <span>Open Scaffold</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
            </button>

            {/* Small info line */}
            <div className="text-[11px] font-mono text-muted-foreground tracking-wider uppercase pt-2">
              free to start <span className="text-accent/30 mx-1.5">•</span> no account <span className="text-accent/30 mx-1.5">•</span> built on 0G
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
