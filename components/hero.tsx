'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon, CheckmarkCircle01Icon } from '@hugeicons/core-free-icons'

type TabType = 'reviewer' | 'debugger' | 'docs' | 'prompts' | 'skills'

interface HeroProps {
  launchApp: () => void
}

export function Hero({ launchApp }: HeroProps) {
  const [activeTab, setActiveTab] = useState<TabType>('reviewer')

  const tabContent = {
    reviewer: {
      fileName: 'review_session.ts',
      badge: '01 — Code Reviewer',
      title: 'Decentralized Code Auditor',
      code: `// ⚠️ VULNERABILITY DETECTED
async function getUser(id: string) {
  // CRITICAL: SQL Injection vulnerability
  const query = \`SELECT * FROM users WHERE id = \${id}\`;
  return db.execute(query);
}`,
      feedback: {
        severity: 'CRITICAL',
        color: 'text-red-400 border-red-500/20 bg-red-500/5',
        title: 'SQL Injection Vulnerability',
        desc: 'Unsanitized input interpolation in raw database queries can lead to arbitrary database reads/writes. Refactor using parameterized bindings.',
        fix: `const query = 'SELECT * FROM users WHERE id = ?';
return db.execute(query, [id]);`
      },
      tx: '0x8f2d...e4a1'
    },
    debugger: {
      fileName: 'runtime_panic.log',
      badge: '02 — Debugger',
      title: 'Shared Knowledge Base',
      code: `TypeError: Cannot read properties of undefined (reading 'map')
  at HomeView (home-view.tsx:14:22)
  at Page (page.tsx:58:12)`,
      feedback: {
        severity: 'RESOLVED',
        color: 'text-accent border-accent/20 bg-accent/5',
        title: 'Undefended Null State in Map',
        desc: 'The matches collection was being mapped before the async response loaded. Implemented optional chaining and empty-array fallback.',
        fix: `// Safe execution path
const items = response?.data?.matches ?? [];
return items.map((item) => <Card key={item.id} ... />);`
      },
      tx: '0x3c9a...91b4'
    },
    docs: {
      fileName: 'mintlify_doc.md',
      badge: '03 — Docs Generator',
      title: 'Immutable Documentation API',
      code: `/**
 * Publishes prompt payload directly to the 0G storage grid
 * @param {PromptConfig} config - The system prompt parameters
 * @param {string} signature - Author wallet verification
 */
async function publishPrompt(config, signature) { ... }`,
      feedback: {
        severity: 'DOCS GENERATED',
        color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5',
        title: 'Generated API References',
        desc: 'Structured developer documentation detailing typing contracts, parameters, and on-chain payload structures.',
        fix: `| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| \`config\` | \`PromptConfig\` | Yes | System prompt variables |
| \`signature\` | \`string\` | Yes | Provable author signature |`
      },
      tx: '0x7e22...45f9'
    },
    prompts: {
      fileName: 'system_prompt.yml',
      badge: '04 — Prompt Registry',
      title: 'Version Controlled Prompt Registry',
      code: `name: "NextJS 16 Expert"
author: "0x71C...4f2e"
version: "1.0.4"
instructions: |
  Act as a senior front-end engineer.
  Prioritize CSS-in-JS variables, semantic elements,
  and Zero-config Tailwind v4 optimizations.`,
      feedback: {
        severity: 'PROVABLE AUTHORSHIP',
        color: 'text-violet-400 border-violet-500/20 bg-violet-500/5',
        title: 'Stored in 0G Registry',
        desc: 'Your system prompts are mapped to your wallet signature. Anyone using or extending this prompt triggers provable authorship attribution.',
        fix: `Signature: 0x92f8a...33cd
Verifiable Hash: 0g::prompt::1.0.4::0x71c...`
      },
      tx: '0x12a9...bd88'
    },
    skills: {
      fileName: 'hallmark_rules.json',
      badge: '05 — Skills Registry',
      title: 'Custom AI Hallmark Skillsets',
      code: `{
  "skillName": "base-ui-strict",
  "author": "0x9d3...8e11",
  "rule": "Avoid naked HTML input primitives.",
  "suggestion": "Always import from @base-ui/react"
}`,
      feedback: {
        severity: 'COMMUNITY SKILL',
        color: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
        title: 'Installed in Assistant Memory',
        desc: 'Instantly load this design philosophy into your coding assistant workspace. Syncs settings across developers via 0G.',
        fix: `// Enabled rulesets
"base-ui-strict": "active"
"tailwind-v4-only": "active"`
      },
      tx: '0x5c7f...ee33'
    }
  }

  return (
    <section 
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-20 overflow-hidden bg-[#0a0e27] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url("/bg-dark.webp")' }}
    >
      {/* Blending overlay gradients to integrate background image seamlessly */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e27]/50 via-transparent to-[#0a0e27] -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] -z-10" />

      {/* Hero Header */}
      <div className="max-w-4xl text-center space-y-8 relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-xs font-semibold tracking-wider text-accent uppercase shadow-[0_0_15px_rgba(0,255,153,0.05)]">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          built on 0G · permanently stored
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl md:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tight">
          The toolkit that <br />
          <span className="text-accent">
            vibe coders
          </span>{' '}
          trust.
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed">
          Review code. Debug errors. Generate docs. Publish prompts and skills.{' '}
          <span className="text-foreground font-medium">
            Every output stored permanently on 0G
          </span>{' '}
          — verifiable, ownable, yours.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
          <button 
            onClick={launchApp}
            className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-accent text-[#0a0e27] font-semibold text-sm hover:bg-accent/90 transition-all duration-300 shadow-[0_4px_20px_rgba(0,255,153,0.25)] hover:scale-[1.02]"
          >
            <span>Open app</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
          </button>
          <button className="flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/10 bg-white/[0.02] text-foreground font-semibold text-sm hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300">
            <span>Browse registry</span>
          </button>
        </div>

        {/* Trust Statement */}
        <div className="text-xs text-muted-foreground/80 font-mono tracking-wide pt-2">
          no account needed <span className="text-accent/30 mx-1.5">•</span> connect wallet <span className="text-accent/30 mx-1.5">•</span> free to start
        </div>
      </div>

      {/* Premium Dashboard Interactive Interface */}
      <div className="relative mt-20 mx-auto w-full max-w-4xl z-20">
        {/* Glow behind dashboard */}
        <div className="absolute -inset-1 rounded-2xl bg-accent/[0.08] blur-xl opacity-80" />

        <div className="relative bg-[#0d122e]/90 border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md">
          {/* Header bar */}
          <div className="border-b border-white/[0.08] bg-[#070b20]/60 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Window controls and title */}
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="h-4 w-px bg-white/10" />
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono bg-white/5 px-2.5 py-1 rounded">
                <span className="text-accent">0G_node::</span>
                {tabContent[activeTab].fileName}
              </div>
            </div>

            {/* Dashboard Tabs Selector */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
              {(Object.keys(tabContent) as TabType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono tracking-tight transition-all whitespace-nowrap ${
                    activeTab === tab
                      ? 'bg-accent/10 text-accent border border-accent/20'
                      : 'text-muted-foreground hover:text-foreground hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Workspace Area */}
          <div className="flex flex-col md:flex-row min-h-[350px]">
            {/* Code / Input Panel */}
            <div className="flex-1 p-6 border-r border-white/[0.08] bg-[#070b20]/30 font-mono text-[13px] leading-relaxed text-slate-300 relative overflow-x-auto">
              <div className="absolute top-4 right-4 text-[10px] text-white/20 uppercase font-mono tracking-widest select-none">
                Input Payload
              </div>
              <pre className="text-slate-300 font-mono">
                <code>{tabContent[activeTab].code}</code>
              </pre>
            </div>

            {/* AI Review / Output Panel */}
            <div className="w-full md:w-[360px] p-6 bg-[#0a0e27]/50 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Status Indicator */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-white/30 uppercase font-mono tracking-widest">
                    AI Output
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider font-mono border ${
                      tabContent[activeTab].feedback.color
                    }`}
                  >
                    {tabContent[activeTab].feedback.severity}
                  </span>
                </div>

                <h4 className="text-sm font-bold tracking-tight text-foreground font-display">
                  {tabContent[activeTab].feedback.title}
                </h4>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {tabContent[activeTab].feedback.desc}
                </p>

                {/* Simulated Fix Box */}
                <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-lg font-mono text-[11px] text-slate-200">
                  <div className="text-[9px] text-accent font-bold uppercase mb-1.5 font-mono">
                    Output Action / Structured Snippet
                  </div>
                  <pre className="overflow-x-auto whitespace-pre font-mono">
                    <code>{tabContent[activeTab].feedback.fix}</code>
                  </pre>
                </div>
              </div>

              {/* Immutable Transaction Hash */}
              <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <HugeiconsIcon icon={CheckmarkCircle01Icon} size={14} className="text-accent" />
                  <span>Permanent IPFS Root</span>
                </div>
                <span className="text-accent hover:underline cursor-pointer">
                  {tabContent[activeTab].tx}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
