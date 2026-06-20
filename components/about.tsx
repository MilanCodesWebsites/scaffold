import { HugeiconsIcon } from '@hugeicons/react'
import { Shield01Icon, Brain01Icon, Database01Icon, Loading01Icon } from '@hugeicons/core-free-icons'

export function About() {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden bg-[#0a0e27]">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute bottom-0 right-10 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Heading and Label */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="text-xs font-semibold font-mono tracking-widest text-accent uppercase">
              // why scaffold
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Vibe coding ships fast. <br />
              <span className="text-muted-foreground font-normal">Your workflow should keep up.</span>
            </h2>

            {/* Visual Flow diagram inside the column */}
            <div className="pt-8 hidden lg:block">
              <div className="relative p-6 border border-white/[0.05] bg-white/[0.01] rounded-2xl space-y-6">
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span>Audit Lifecycle</span>
                  <span className="text-accent flex items-center gap-1">
                    <HugeiconsIcon icon={Loading01Icon} size={12} className="animate-spin" /> Auto-syncing
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Step 1 */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                      <HugeiconsIcon icon={Brain01Icon} size={16} className="text-accent" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-foreground">AI Generation</div>
                      <div className="text-[10px] text-muted-foreground font-mono">Workspace prompts & edits</div>
                    </div>
                  </div>

                  {/* Connector Line */}
                  <div className="w-0.5 h-6 bg-accent/30 ml-4" />

                  {/* Step 2 */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center shadow-[0_0_10px_rgba(0,255,153,0.1)]">
                      <HugeiconsIcon icon={Shield01Icon} size={16} className="text-accent" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-foreground">Scaffold Audit Trail</div>
                      <div className="text-[10px] text-muted-foreground font-mono">Cryptographic verification</div>
                    </div>
                  </div>

                  {/* Connector Line */}
                  <div className="w-0.5 h-6 bg-accent/30 ml-4" />

                  {/* Step 3 */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/30 flex items-center justify-center">
                      <HugeiconsIcon icon={Database01Icon} size={16} className="text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-foreground">0G Storage Node</div>
                      <div className="text-[10px] text-muted-foreground font-mono">Permanent, tamper-proof registry</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy Blocks */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                AI coding assistants help you write. But they don't help you own what you build.{' '}
                <span className="text-foreground font-semibold">
                  No audit trail. No shared memory. No way to prove your process.
                </span>
              </p>
              
              <p>
                Scaffold is the missing layer. Every review, every debug session, every doc and prompt 
                you generate gets stored permanently on{' '}
                <span className="text-accent hover:underline cursor-pointer font-medium">
                  0G decentralized storage
                </span>. 
                Tamper-proof. Shareable. Yours forever.
              </p>
            </div>

            {/* Accent Highlight box */}
            <div className="p-8 border-l-2 border-accent bg-accent/5 rounded-r-2xl space-y-4">
              <h3 className="font-display text-xl font-bold text-foreground">
                Not a note-taking app. Not another AI wrapper.
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                Scaffold acts as the <strong className="text-foreground font-bold font-display">permanent memory for how you build</strong>. 
                Whether you work solo or ship in a decentralized dev squad, your engineering decisions are preserved forever.
              </p>
            </div>

            {/* Mini Stat grid */}
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-5 border border-white/[0.04] bg-white/[0.01] rounded-xl">
                <div className="text-2xl font-bold font-display text-foreground">0 ms</div>
                <div className="text-xs text-muted-foreground mt-1">Database setup required</div>
              </div>
              <div className="p-5 border border-white/[0.04] bg-white/[0.01] rounded-xl">
                <div className="text-2xl font-bold font-display text-foreground">&lt; $0.001</div>
                <div className="text-xs text-muted-foreground mt-1">Average storage fee per audit</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
