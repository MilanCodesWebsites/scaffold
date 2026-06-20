'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ChevronDownIcon, HelpCircleIcon } from '@hugeicons/core-free-icons'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqItems = [
    {
      q: 'Do I need a crypto wallet?',
      a: 'Yes — your wallet is your identity on Scaffold. No email, no password. One click to connect, and everything you store is tied to your address.'
    },
    {
      q: 'Is my code sent somewhere?',
      a: 'Your code is processed by the AI for review, then the output is stored on 0G decentralized storage. Nothing lives on a central server we control.'
    },
    {
      q: 'What is 0G?',
      a: "0G is a decentralized storage and compute network built for AI-native apps. Think of it as permanent, verifiable cloud storage that nobody can take down or tamper with."
    },
    {
      q: 'Can I keep my prompts and skills private?',
      a: 'Yes. Everything in your registry can be set to public or private. Public items are discoverable by the community. Private items are stored on 0G but only accessible by your wallet.'
    },
    {
      q: 'Is this free?',
      a: 'Free to start. You pay small 0G network fees for storage — fractions of a cent per item. No Scaffold subscription.'
    }
  ]

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="relative py-32 px-6 bg-[#0a0e27]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent/3 blur-[120px] -z-10" />

      <div className="max-w-4xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="text-xs font-semibold font-mono tracking-widest text-accent uppercase">
            // questions
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className={`group border border-white/[0.05] rounded-xl bg-[#141829]/20 hover:bg-[#141829]/40 hover:border-white/10 transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-accent/20 bg-[#141829]/40' : ''
                }`}
              >
                {/* Accordion Trigger */}
                <button
                  onClick={() => toggleItem(i)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <HugeiconsIcon 
                      icon={HelpCircleIcon} 
                      size={20} 
                      className={`transition-colors duration-300 ${isOpen ? 'text-accent' : 'text-white/20 group-hover:text-white/40'}`} 
                    />
                    <span className="text-base font-bold text-foreground font-display leading-snug">
                      {item.q}
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 transition-all duration-300 group-hover:border-white/20 ${isOpen ? 'rotate-180 border-accent/20 bg-accent/5' : ''}`}>
                    <HugeiconsIcon 
                      icon={ChevronDownIcon} 
                      size={16} 
                      className={`transition-colors duration-300 ${isOpen ? 'text-accent' : 'text-muted-foreground'}`} 
                    />
                  </div>
                </button>

                {/* Accordion Content */}
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    isOpen ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6 pl-12 text-sm text-muted-foreground leading-relaxed border-t border-white/[0.03] pt-4 bg-[#0a0e27]/20">
                    {item.a}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
