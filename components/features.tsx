import { HugeiconsIcon } from '@hugeicons/react'
import { CodeIcon, TerminalIcon, FileCodeIcon, LibraryIcon, ToggleOnIcon, ArrowRight01Icon } from '@hugeicons/core-free-icons'

export function Features() {
  const featuresList = [
    {
      num: '01',
      title: 'code reviewer',
      icon: <HugeiconsIcon icon={CodeIcon} size={20} className="text-accent" />,
      desc: 'Paste any code. Get a structured AI review with critical, warning, and info severity levels. Every review is stored on 0G with a permanent shareable link. Your codebase has a paper trail now.',
      visual: (
        <div className="mt-4 p-4 rounded-xl bg-[#070b20]/60 border border-white/[0.05] space-y-3 font-mono text-[10px]">
          <div className="flex gap-1.5 justify-between items-center">
            <span className="text-white/40">review_audit.log</span>
            <span className="px-1.5 py-0.5 rounded text-[8px] font-bold border border-red-500/20 text-red-400 bg-red-500/5">
              CRITICAL
            </span>
          </div>
          <div className="h-0.5 bg-white/[0.05] w-full" />
          <div className="text-slate-300">
            <span className="text-accent">line 12:</span> Raw string interpolation found in DB connector. Refactor suggested.
          </div>
        </div>
      )
    },
    {
      num: '02',
      title: 'debugger',
      icon: <HugeiconsIcon icon={TerminalIcon} size={20} className="text-accent" />,
      desc: 'Paste your error. Get the fix. The solution gets stored in a shared public knowledge base on 0G — built by every developer who uses Scaffold. Like Stack Overflow, but nobody owns it.',
      visual: (
        <div className="mt-4 p-4 rounded-xl bg-[#070b20]/60 border border-white/[0.05] space-y-3 font-mono text-[10px]">
          <div className="flex items-center justify-between text-white/40">
            <span>console.trace()</span>
            <span className="text-emerald-400">RESOLVED</span>
          </div>
          <div className="h-0.5 bg-white/[0.05] w-full" />
          <div className="text-red-400">TypeError: data.map is not a function</div>
          <div className="text-emerald-400">→ Fixed: (data ?? []).map(...)</div>
        </div>
      )
    },
    {
      num: '03',
      title: 'docs generator',
      icon: <HugeiconsIcon icon={FileCodeIcon} size={20} className="text-accent" />,
      desc: "Paste a function, a module, or an entire file. Get clean, structured documentation out. Mintlify-quality output, stored permanently. Your docs don't disappear when you close the tab.",
      visual: (
        <div className="mt-4 p-4 rounded-xl bg-[#070b20]/60 border border-white/[0.05] space-y-2 font-mono text-[10px]">
          <div className="text-cyan-400 font-bold"># API Reference</div>
          <div className="text-slate-400">Parameters:</div>
          <div className="grid grid-cols-3 gap-1 border-t border-white/5 pt-1 text-[9px] text-white/50">
            <span>name</span>
            <span className="text-accent">string</span>
            <span>required</span>
          </div>
        </div>
      )
    },
    {
      num: '04',
      title: 'prompt registry',
      icon: <HugeiconsIcon icon={LibraryIcon} size={20} className="text-accent" />,
      desc: 'Publish your best system prompts. Discover what other vibe coders are running. Version-controlled, permanently stored on 0G. Authorship is provable. No one can fork without credit.',
      visual: (
        <div className="mt-4 p-4 rounded-xl bg-[#070b20]/60 border border-white/[0.05] space-y-2 font-mono text-[10px]">
          <div className="flex justify-between items-center text-white/40">
            <span>sys_engineer.yml</span>
            <span className="text-violet-400">v1.2.0</span>
          </div>
          <div className="text-[9px] text-slate-300 truncate">
            Owner: <span className="text-accent">0x8fb9...e21a</span>
          </div>
          <div className="text-white/20 select-none text-[8px] truncate">
            "You are a NextJS 16 static builder..."
          </div>
        </div>
      )
    },
    {
      num: '05',
      title: 'skills registry',
      icon: <HugeiconsIcon icon={ToggleOnIcon} size={20} className="text-accent" />,
      desc: 'Publish and install hallmark-style rule sets for your AI coding assistant. Design opinions. Code standards. Testing patterns. Browse the community registry or keep your skills private on-chain.',
      visual: (
        <div className="mt-4 p-4 rounded-xl bg-[#070b20]/60 border border-white/[0.05] space-y-3 font-mono text-[10px]">
          <div className="flex items-center justify-between text-white/40">
            <span>base-ui.json</span>
            <span className="text-amber-400">ENABLED</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px]">Private storage</span>
            <div className="w-6 h-3.5 bg-accent/20 border border-accent/40 rounded-full p-0.5 flex justify-end items-center cursor-pointer">
              <div className="w-2.5 h-2.5 bg-accent rounded-full" />
            </div>
          </div>
        </div>
      )
    }
  ]

  return (
    <section id="features" className="relative py-32 px-6 bg-[#0a0e27]">
      {/* Decorative radial lighting */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_60%_at_center,rgba(0,255,153,0.02),rgba(10,14,39,0))]" />

      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-6">
          <div className="text-xs font-semibold font-mono tracking-widest text-accent uppercase">
            // what's inside
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Five tools. One workflow. <br />
            <span className="text-white/90">
              Everything on-chain.
            </span>
          </h2>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresList.map((feature, i) => (
            <div
              key={i}
              className="group relative flex flex-col justify-between p-8 rounded-2xl bg-[#141829]/30 border border-white/[0.06] hover:border-accent/30 hover:bg-[#141829]/50 transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.2)]"
            >
              {/* Card Glow */}
              <div className="absolute inset-0 rounded-2xl bg-accent/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

              <div className="space-y-6">
                {/* Header of Card */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 group-hover:border-accent/20 group-hover:bg-accent/5 transition-all duration-300">
                    {feature.icon}
                  </div>
                  <span className="font-display text-5xl font-black text-white/5 group-hover:text-accent/5 select-none transition-colors duration-300">
                    {feature.num}
                  </span>
                </div>

                {/* Title & Description */}
                <div className="space-y-3">
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>

              {/* Visual widget representation */}
              {feature.visual}
            </div>
          ))}

          {/* Callout box to balance the 3-column layout */}
          <div className="p-8 rounded-2xl bg-[#141829]/40 border border-accent/20 flex flex-col justify-between relative overflow-hidden group shadow-[0_4px_30px_rgba(0,255,153,0.02)]">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-accent/5 rounded-full blur-2xl transition-all duration-500" />
            
            <div className="space-y-4">
              <span className="text-xs font-mono text-accent">PROVABLE INTELLECTUAL PROPERTY</span>
              <h3 className="font-display text-2xl font-bold leading-tight text-foreground">
                Your code remains yours.
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                By storing cryptographically signed records on 0G storage networks, your code audits, generation files, and customized prompts are verifiable forever.
              </p>
            </div>

            <div className="pt-8 flex items-center gap-2 text-xs font-bold text-accent font-mono cursor-pointer hover:underline">
              <span>Read the 0G network architecture</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
