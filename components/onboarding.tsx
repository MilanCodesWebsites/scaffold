'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Grid3X3Icon, ArrowRight01Icon, ArrowLeft01Icon, CheckmarkCircle01Icon } from '@hugeicons/core-free-icons'
import { Aurora } from './aurora'

interface OnboardingProps {
  onComplete: () => void
  onClose: () => void
}

type StepKey = 1 | 2 | 3 | 4 | 5 | 'success'

export function Onboarding({ onComplete, onClose }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState<StepKey>(1)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Form states
  const [name, setName] = useState('')
  const [mainlyBuild, setMainlyBuild] = useState<string>('')
  const [primaryStack, setPrimaryStack] = useState<string[]>([])
  const [vibeCodeTool, setVibeCodeTool] = useState<string[]>([])
  const [useCase, setUseCase] = useState<string[]>([])

  const handleNext = () => {
    if (currentStep === 5) {
      // Save answers in localStorage
      const data = {
        name,
        mainlyBuild,
        primaryStack,
        vibeCodeTool,
        useCase,
        timestamp: new Date().toISOString()
      }
      localStorage.setItem('scaffold_onboarding', JSON.stringify(data))
      
      // Animate to success screen
      transitionToStep('success')
    } else if (typeof currentStep === 'number') {
      transitionToStep((currentStep + 1) as StepKey)
    }
  }

  const handleBack = () => {
    if (currentStep === 1) {
      onClose()
    } else if (currentStep === 'success') {
      transitionToStep(5)
    } else if (typeof currentStep === 'number') {
      transitionToStep((currentStep - 1) as StepKey)
    }
  }

  const transitionToStep = (nextStep: StepKey) => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentStep(nextStep)
      setIsTransitioning(false)
    }, 250)
  }

  // Validation
  const isStepValid = () => {
    if (currentStep === 1) return name.trim().length > 0
    if (currentStep === 2) return mainlyBuild.length > 0
    return true // steps 3, 4, 5 are multiselect and can be empty
  }

  return (
    <div className="w-screen h-screen flex overflow-hidden bg-[#0a0e27] font-sans">
      
      {/* LEFT 65%: Dark backdrop with Aurora wave component */}
      <div className="hidden md:flex w-[65%] h-full bg-[#0a0e27] items-center justify-center border-r border-white/[0.04] relative select-none">
        <div className="absolute inset-0 z-0">
          <Aurora
            colorStops={['#00ff99', '#0a0e27', '#00e57f']}
            blend={0.6}
            amplitude={1.0}
            speed={0.5}
          />
        </div>
      </div>

      {/* RIGHT 35%: White/Light Surface (forms and controls) */}
      <div className="w-full md:w-[35%] h-full bg-white text-slate-900 flex flex-col justify-between p-10 md:p-14 relative z-20">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between">
          <span className="font-display text-base font-extrabold tracking-tight text-slate-800">
            Scaffold
          </span>
          {typeof currentStep === 'number' && (
            <span className="text-xs font-semibold font-mono text-slate-400">
              {currentStep} of 5
            </span>
          )}
        </div>

        {/* Content Area with smooth transition classes */}
        <div className="my-auto py-8">
          <div 
            className={`transition-all duration-300 transform ${
              isTransitioning 
                ? 'opacity-0 -translate-x-3' 
                : 'opacity-100 translate-x-0'
            }`}
          >
            {/* Step 1: Name */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 leading-tight">
                  What should <br />we call you?
                </h2>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && isStepValid()) {
                      e.preventDefault()
                      handleNext()
                    }
                  }}
                  placeholder="your name"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3.5 text-sm text-slate-900 focus:outline-none focus:border-slate-800 focus:ring-1 focus:ring-slate-800 font-sans transition-all"
                  autoFocus
                />
              </div>
            )}

            {/* Step 2: Build Focus */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 leading-tight">
                  What do you <br />mainly build?
                </h2>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Web apps', 'Mobile', 'Backend', 'Everything'].map((option) => {
                    const isSelected = mainlyBuild === option
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setMainlyBuild(option)}
                        className={`px-5 py-3 border rounded-full text-xs font-bold transition-all duration-200 ${
                          isSelected
                            ? 'border-slate-900 bg-slate-900 text-white shadow-sm scale-[1.01]'
                            : 'border-slate-200 text-slate-600 hover:border-slate-800 hover:text-slate-800'
                        }`}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Stack */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 leading-tight">
                  What's your <br />primary stack?
                </h2>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Next.js', 'React', 'Vue', 'Svelte', 'Node', 'Python', 'Other'].map((option) => {
                    const isSelected = primaryStack.includes(option)
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setPrimaryStack(primaryStack.filter((item) => item !== option))
                          } else {
                            setPrimaryStack([...primaryStack, option])
                          }
                        }}
                        className={`px-5 py-3 border rounded-full text-xs font-bold transition-all duration-200 ${
                          isSelected
                            ? 'border-slate-900 bg-slate-900 text-white shadow-sm scale-[1.01]'
                            : 'border-slate-200 text-slate-600 hover:border-slate-800 hover:text-slate-800'
                        }`}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Vibe Coding Tool */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 leading-tight">
                  How do you <br />vibe code?
                </h2>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Cursor', 'Claude Code', 'Copilot', 'v0', 'Lovable', 'Other'].map((option) => {
                    const isSelected = vibeCodeTool.includes(option)
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setVibeCodeTool(vibeCodeTool.filter((item) => item !== option))
                          } else {
                            setVibeCodeTool([...vibeCodeTool, option])
                          }
                        }}
                        className={`px-5 py-3 border rounded-full text-xs font-bold transition-all duration-200 ${
                          isSelected
                            ? 'border-slate-900 bg-slate-900 text-white shadow-sm scale-[1.01]'
                            : 'border-slate-200 text-slate-600 hover:border-slate-800 hover:text-slate-800'
                        }`}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Step 5: Goal */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 leading-tight">
                  What do you want <br />Scaffold for?
                </h2>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Code reviews', 'Debugging', 'Docs', 'Prompt registry', 'Skills registry'].map((option) => {
                    const isSelected = useCase.includes(option)
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setUseCase(useCase.filter((item) => item !== option))
                          } else {
                            setUseCase([...useCase, option])
                          }
                        }}
                        className={`px-5 py-3 border rounded-full text-xs font-bold transition-all duration-200 ${
                          isSelected
                            ? 'border-slate-900 bg-slate-900 text-white shadow-sm scale-[1.01]'
                            : 'border-slate-200 text-slate-600 hover:border-slate-800 hover:text-slate-800'
                        }`}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Success screen */}
            {currentStep === 'success' && (
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                  <HugeiconsIcon icon={CheckmarkCircle01Icon} size={24} className="text-emerald-600" />
                </div>
                
                <div className="space-y-2">
                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 leading-tight">
                    Onboarding Complete
                  </h2>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Your preferences have been saved locally. Scaffold permanent workspace memory is ready.
                  </p>
                </div>

                {/* Stored local profile code-mockup */}
                <div className="p-5 rounded-lg border border-slate-200 bg-slate-50 font-mono text-[11px] leading-relaxed text-slate-700">
                  <div className="text-[9px] uppercase font-bold text-slate-400 mb-2 font-mono">
                    ~/.scaffold/vault.json
                  </div>
                  <pre className="font-mono">
                    <code>{JSON.stringify({
                      user: name || 'vibe_coder',
                      focus: mainlyBuild || 'Everything',
                      stack: primaryStack.length ? primaryStack.join(', ') : 'Default',
                      assistant: vibeCodeTool.length ? vibeCodeTool.join(', ') : 'Standard'
                    }, null, 2)}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Navigation Buttons */}
        <div className="space-y-4">
          {currentStep !== 'success' ? (
            <div className="flex gap-3">
              {/* Back Button */}
              <button
                onClick={handleBack}
                className="flex items-center justify-center w-14 h-14 border border-slate-200 hover:border-slate-400 rounded-lg text-slate-500 hover:text-slate-950 transition-colors"
                title="Go back"
              >
                <HugeiconsIcon icon={ArrowLeft01Icon} size={20} />
              </button>
              
              {/* Next/Submit Button */}
              <button
                onClick={handleNext}
                disabled={!isStepValid()}
                className={`flex-1 h-14 bg-slate-900 text-white font-semibold text-xs py-4.5 px-6 rounded-lg flex items-center justify-center gap-1.5 transition-colors tracking-wider uppercase font-mono shadow-sm ${
                  isStepValid()
                    ? 'hover:bg-slate-800'
                    : 'opacity-40 cursor-not-allowed'
                }`}
              >
                <span>{currentStep === 5 ? "Let's build" : 'Continue'}</span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={onComplete}
              className="w-full h-14 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-4.5 px-6 rounded-lg flex items-center justify-center gap-1.5 transition-colors tracking-wider uppercase font-mono shadow-sm"
            >
              <span>Go to Workspace</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
            </button>
          )}
        </div>

      </div>
    </div>
  )
}
