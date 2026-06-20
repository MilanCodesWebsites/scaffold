'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  CheckmarkCircle01Icon,
  ClipboardCopyIcon,
  Home01Icon,
  CodeIcon,
  TerminalIcon,
  FileCodeIcon,
  ArrowLeft01Icon,
  AlertCircleIcon,
  GitCommitIcon
} from '@hugeicons/core-free-icons'

export default function SharedReceiptPage() {
  const router = useRouter()
  const params = useParams()
  const rootHash = typeof params?.rootHash === 'string' ? params.rootHash : ''

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<any>(null)
  const [copied, setCopied] = useState(false)

  const getSeverityBadgeClass = (severity: string) => {
    const s = (severity || '').toUpperCase()
    switch (s) {
      case 'CRITICAL':
        return 'bg-red-600 border-red-600 text-white font-extrabold'
      case 'HIGH':
        return 'bg-orange-50 border-orange-400 text-orange-700'
      case 'MEDIUM':
        return 'bg-amber-50 border-amber-400 text-amber-700'
      case 'LOW':
      default:
        return 'bg-slate-50 border-slate-300 text-slate-600'
    }
  }

  const getScoreCircleClass = (score: number) => {
    const s = typeof score === 'number' ? score : 100
    if (s >= 90) {
      return 'border-green-400 text-green-600 bg-green-50'
    } else if (s >= 70) {
      return 'border-amber-400 text-amber-600 bg-amber-50'
    } else if (s >= 50) {
      return 'border-orange-400 text-orange-600 bg-orange-50'
    } else {
      return 'border-red-500 text-red-600 bg-red-50'
    }
  }

  useEffect(() => { 
    if (!rootHash) return
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/storage/${rootHash}`)
        if (!res.ok) {
          throw new Error(await res.text())
        }
        const text = await res.text()
        const parsed = JSON.parse(text)
        setData(parsed)
      } catch (err: any) {
        console.error(err)
        setError(err.message || String(err))
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [rootHash])

  const copyContent = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-16">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/dashboard')}
            className="flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-all cursor-pointer"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
          </button>
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-base text-slate-950 tracking-tight flex items-center gap-1.5 select-none">
              <span className="h-5 w-5 rounded bg-slate-950 flex items-center justify-center text-white text-[10px] font-black italic">S</span>
              Scaffold <span className="text-[10px] font-mono text-slate-400 font-bold">GRID</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {data?.type === 'roast' && data.reviewResult?.verdict && (
            <button
              onClick={() => {
                const shareUrl = window.location.href
                const tweetText = `Scaffold just roasted my code: '${data.reviewResult.verdict}' 💀 ${shareUrl}`
                navigator.clipboard.writeText(tweetText)
                alert('Roast tweet copied to clipboard!')
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-200 bg-amber-50 text-[10px] font-mono font-bold tracking-tight text-amber-700 hover:bg-amber-100 transition-colors shadow-2xs cursor-pointer"
            >
              <span>Share Roast 🐦</span>
            </button>
          )}
          {rootHash && (
            <a
              href={`https://storagescan-galileo.0g.ai/file/${rootHash}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-200 bg-emerald-50 text-[10px] font-mono font-bold tracking-tight text-emerald-700 hover:bg-emerald-100 transition-colors shadow-2xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              <span>0G STORAGE VERIFIED</span>
            </a>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 pt-10">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <span className="animate-spin h-8 w-8 border-4 border-slate-200 border-t-slate-900 rounded-full inline-block" />
            <span className="text-xs font-mono text-slate-500 font-bold">Retrieving decentralized receipt...</span>
          </div>
        )}

        {error && (
          <div className="p-6 border border-red-200 bg-red-50 rounded-xl space-y-3 text-center">
            <HugeiconsIcon icon={AlertCircleIcon} size={24} className="text-red-500 mx-auto" />
            <h3 className="text-sm font-bold text-red-950">Failed to Retrieve Content</h3>
            <p className="text-xs text-red-700 max-w-md mx-auto">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold uppercase rounded-lg transition-colors cursor-pointer"
            >
              Retry Sync
            </button>
          </div>
        )}

        {data && (
          <div className="space-y-8 animate-fade-in">
            {/* Header info card */}
            <div className="p-5 border border-slate-200 bg-white rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-3xs">
              <div className="space-y-1 text-left">
                <span className="text-[9px] uppercase font-bold tracking-widest font-mono text-slate-400">
                  Shared Resource Receipt
                </span>
                <h2 className="text-sm font-bold text-slate-950 capitalize flex items-center gap-1.5">
                  {data.type === 'roast' ? (
                    <>
                      <span className="text-sm">🔥</span>
                      Code Roast Report
                    </>
                  ) : data.type === 'reviewer' ? (
                    <>
                      <HugeiconsIcon icon={CodeIcon} size={14} className="text-indigo-500" />
                      Code Review Report
                    </>
                  ) : data.type === 'debugger' ? (
                    <>
                      <HugeiconsIcon icon={TerminalIcon} size={14} className="text-red-500" />
                      Runtime Diagnosis Receipt
                    </>
                  ) : data.type === 'commits' ? (
                    <>
                      <HugeiconsIcon icon={GitCommitIcon} size={14} className="text-amber-500" />
                      Commit Message Receipt
                    </>
                  ) : (
                    <>
                      <HugeiconsIcon icon={FileCodeIcon} size={14} className="text-emerald-500" />
                      Module Documentation Block
                    </>
                  )}
                </h2>
              </div>
              <div className="flex flex-col text-right font-mono text-[9px] text-slate-400">
                <span>Root Hash: {rootHash.slice(0, 12)}...{rootHash.slice(-12)}</span>
                <a
                  href={`https://storagescan-galileo.0g.ai/file/${rootHash}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-500 hover:underline hover:text-slate-900 mt-0.5"
                >
                  View full scan on storagescan-galileo.0g.ai →
                </a>
              </div>
            </div>

            {/* RENDER CODE REVIEWER RECEIPT */}
            {(data.type === 'reviewer' || data.type === 'roast') && data.reviewResult && (
              <div className="space-y-8">
                {/* Results Panel */}
                <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs">
                  <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between flex-wrap gap-4">
                    <div className="space-y-1 text-left">
                      <span className="text-[10px] uppercase font-bold tracking-widest font-mono text-slate-400">
                        {data.type === 'roast' ? '🔥 Savage Code Roast Output' : 'Audited Security Output'}
                      </span>
                      <h4 className="text-sm font-bold text-slate-950">
                        {data.type === 'roast' ? 'The Roast' : 'Verifiable Audit Summary'}
                      </h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-mono text-slate-400 font-bold uppercase">
                        Safety Score:
                      </span>
                      <span className={`px-3.5 py-1.5 text-xs font-mono font-extrabold rounded-full border shadow-2xs ${getScoreCircleClass(data.reviewResult.score)}`}>
                        {data.reviewResult.score} / 100
                      </span>
                    </div>
                  </div>

                  {/* Roast Verdict */}
                  {data.type === 'roast' && data.reviewResult.verdict && (
                    <div className="p-6 border-b border-slate-100 bg-amber-50/30 text-left">
                      <div className="text-xs font-mono uppercase tracking-wider text-amber-600 font-extrabold mb-2 flex items-center gap-1.5">
                        <span>🔥 Roast Verdict</span>
                      </div>
                      <p className="text-sm md:text-base font-extrabold text-slate-900 leading-relaxed font-display border-l-4 border-amber-500 pl-3.5 py-1 italic bg-amber-500/5 rounded-r">
                        &ldquo;{data.reviewResult.verdict}&rdquo;
                      </p>
                    </div>
                  )}

                  {/* Vulnerabilities loop */}
                  <div className="p-6 space-y-6 divider-y divide-slate-100 text-left">
                    {(!data.reviewResult.vulnerabilities || data.reviewResult.vulnerabilities.length === 0) ? (
                      <div className="py-8 text-center space-y-2">
                        <HugeiconsIcon icon={CheckmarkCircle01Icon} size={24} className="text-emerald-500 mx-auto" />
                        <h4 className="text-xs font-bold text-slate-950 font-display">No Vulnerabilities Identified</h4>
                        <p className="text-[11px] text-slate-400 max-w-sm mx-auto font-sans leading-normal">
                          This module successfully passes all structural AST rulesets and safety validation checks.
                        </p>
                      </div>
                    ) : (
                      data.reviewResult.vulnerabilities.map((vuln: any) => (
                        <div key={vuln.id} className="space-y-3 pb-6 border-b last:border-0 border-slate-100">
                          <div className="flex items-center justify-between">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold tracking-wider font-mono border ${getSeverityBadgeClass(vuln.severity)}`}>
                              {vuln.severity}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">
                              Line {vuln.line}
                            </span>
                          </div>
                          <h5 className="text-xs font-extrabold text-slate-950 font-display">
                            {vuln.title}
                          </h5>
                          <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                            {vuln.description}
                          </p>

                          {/* Code side-by-side */}
                          {vuln.targetText && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                              <div className="p-3 bg-red-50/20 border border-red-100 rounded-lg font-mono text-[10px] text-red-700 overflow-x-auto">
                                <div className="text-[8px] text-red-500 font-extrabold uppercase mb-1 font-mono">
                                  Original Code
                                </div>
                                <pre className="font-mono"><code>{vuln.targetText}</code></pre>
                              </div>
                              <div className="p-3 bg-emerald-50/20 border border-emerald-100 rounded-lg font-mono text-[10px] text-emerald-700 overflow-x-auto">
                                <div className="text-[8px] text-emerald-500 font-extrabold uppercase mb-1 font-mono">
                                  Suggested Refactor
                                </div>
                                <pre className="font-mono"><code>{vuln.suggestedText}</code></pre>
                              </div>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Refactored Clean Code Result */}
                {data.reviewResult.cleanCode && (
                  <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs">
                    <div className="border-b border-slate-200 bg-slate-50 px-5 py-3 flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>Clean Version (Verifiable Signed Output)</span>
                      <button
                        onClick={() => copyContent(data.reviewResult.cleanCode)}
                        className="flex items-center gap-1 text-slate-500 hover:text-slate-800 transition-colors font-bold uppercase text-[10px]"
                      >
                        <HugeiconsIcon icon={copied ? CheckmarkCircle01Icon : ClipboardCopyIcon} size={12} className={copied ? 'text-emerald-500' : ''} />
                        <span>{copied ? 'Copied' : 'Copy Code'}</span>
                      </button>
                    </div>
                    <pre className="p-5 font-mono text-[11px] text-slate-700 bg-white overflow-x-auto leading-relaxed text-left">
                      <code>{data.reviewResult.cleanCode}</code>
                    </pre>
                  </div>
                )}
              </div>
            )}

            {/* RENDER DEBUGGER RECEIPT */}
            {data.type === 'debugger' && data.debugResult && (
              <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs text-left">
                <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between flex-wrap gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-widest font-mono text-red-600 font-extrabold">
                      Diagnostic Resolve Certificate
                    </span>
                    <h4 className="text-sm font-bold text-slate-950 font-display">
                      {data.debugResult.errorType} in {data.debugResult.file}:{data.debugResult.line}
                    </h4>
                  </div>
                  <span className="px-3.5 py-1.5 text-xs font-mono font-extrabold rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-2xs">
                    RESOLVED
                  </span>
                </div>

                <div className="p-6 space-y-6">
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wide font-mono">
                      Root Cause Analysis
                    </h5>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">
                      {data.debugResult.rootCause}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wide font-mono">
                      AST Correction Patch Diffs
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="border border-red-100 rounded-lg overflow-hidden">
                        <div className="bg-red-50 px-3 py-1.5 text-[9px] font-mono text-red-600 font-extrabold border-b border-red-100 uppercase">
                          Defunct (Line {data.debugResult.line})
                        </div>
                        <pre className="p-4 bg-red-50/10 font-mono text-[10px] text-red-700 leading-relaxed overflow-x-auto">
                          <code>{data.debugResult.oldCode}</code>
                        </pre>
                      </div>
                      <div className="border border-emerald-100 rounded-lg overflow-hidden">
                        <div className="bg-emerald-50 px-3 py-1.5 text-[9px] font-mono text-emerald-600 font-extrabold border-b border-emerald-100 uppercase">
                          Patched Resolution
                        </div>
                        <pre className="p-4 bg-emerald-50/10 font-mono text-[10px] text-emerald-700 leading-relaxed overflow-x-auto">
                          <code>{data.debugResult.newCode}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* RENDER DOCS GENERATOR RECEIPT */}
            {data.type === 'docs' && data.docsResult && (
              <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs text-left">
                <div className="border-b border-slate-200 bg-slate-50 px-5 py-3 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Generated Schema Docs ({data.docsFormat || 'jsdoc'})</span>
                  <button
                    onClick={() => copyContent(data.docsResult)}
                    className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-bold uppercase text-[10px] transition-colors"
                  >
                    <HugeiconsIcon icon={copied ? CheckmarkCircle01Icon : ClipboardCopyIcon} size={13} className={copied ? 'text-emerald-500' : ''} />
                    <span>{copied ? 'Copied!' : 'Copy to Clipboard'}</span>
                  </button>
                </div>
                <pre className="p-5 font-mono text-[11px] text-slate-700 bg-white overflow-x-auto leading-relaxed text-left">
                  <code>{data.docsResult}</code>
                </pre>
              </div>
            )}

            {/* RENDER COMMIT MESSAGE GENERATOR RECEIPT */}
            {data.type === 'commits' && data.commitResult && (
              <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs text-left">
                <div className="border-b border-slate-200 bg-slate-50 px-5 py-3 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Git Commit Generator Receipt ({data.convention || 'conventional'})</span>
                </div>
                
                <div className="p-6 space-y-6 divide-y divide-slate-100">
                  {/* Short */}
                  <div className="space-y-2 text-left">
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      <span>1. Short Variant</span>
                      <button
                        onClick={() => copyContent(data.commitResult.short)}
                        className="text-slate-500 hover:text-slate-900 transition-colors font-bold uppercase text-[9px] flex items-center gap-1 cursor-pointer"
                      >
                        <HugeiconsIcon icon={copied ? CheckmarkCircle01Icon : ClipboardCopyIcon} size={11} className={copied ? 'text-emerald-500' : ''} />
                        <span>Copy</span>
                      </button>
                    </div>
                    <pre className="p-3.5 bg-slate-50 border border-slate-100 rounded-lg font-mono text-[11px] text-slate-800 leading-normal overflow-x-auto select-all">
                      <code>{data.commitResult.short}</code>
                    </pre>
                  </div>

                  {/* Detailed */}
                  <div className="space-y-2 pt-6 text-left">
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      <span>2. Detailed Variant</span>
                      <button
                        onClick={() => copyContent(data.commitResult.detailed)}
                        className="text-slate-500 hover:text-slate-900 transition-colors font-bold uppercase text-[9px] flex items-center gap-1 cursor-pointer"
                      >
                        <HugeiconsIcon icon={copied ? CheckmarkCircle01Icon : ClipboardCopyIcon} size={11} className={copied ? 'text-emerald-500' : ''} />
                        <span>Copy</span>
                      </button>
                    </div>
                    <pre className="p-3.5 bg-slate-50 border border-slate-100 rounded-lg font-mono text-[11px] text-slate-800 leading-normal overflow-x-auto whitespace-pre-wrap select-all max-h-[220px] custom-scroll">
                      <code>{data.commitResult.detailed}</code>
                    </pre>
                  </div>

                  {/* Conventional */}
                  <div className="space-y-2 pt-6 text-left">
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      <span>3. Conventional Variant</span>
                      <button
                        onClick={() => copyContent(data.commitResult.conventional)}
                        className="text-slate-500 hover:text-slate-900 transition-colors font-bold uppercase text-[9px] flex items-center gap-1 cursor-pointer"
                      >
                        <HugeiconsIcon icon={copied ? CheckmarkCircle01Icon : ClipboardCopyIcon} size={11} className={copied ? 'text-emerald-500' : ''} />
                        <span>Copy</span>
                      </button>
                    </div>
                    <pre className="p-3.5 bg-slate-50 border border-slate-100 rounded-lg font-mono text-[11px] text-slate-800 leading-normal overflow-x-auto select-all">
                      <code>{data.commitResult.conventional}</code>
                    </pre>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}
      </main>
    </div>
  )
}
