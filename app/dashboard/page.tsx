'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Grid3X3Icon,
  Home01Icon,
  CodeIcon,
  TerminalIcon,
  FileCodeIcon,
  StickyNote01Icon,
  ToggleOnIcon,
  UserIcon,
  Settings01Icon,
  Search01Icon,
  Wallet01Icon,
  ArrowRight01Icon,
  ArrowLeft01Icon,
  CheckmarkCircle01Icon,
  ChevronDownIcon,
  HelpCircleIcon,
  AlertCircleIcon,
  ClipboardCopyIcon,
  ClipboardCheckIcon,
  Clock01Icon,
  GitCommitIcon
} from '@hugeicons/core-free-icons'

type NavTab =
  | 'overview'
  | 'reviewer'
  | 'debugger'
  | 'docs'
  | 'commits'
  | 'prompts'
  | 'skills'
  | 'profile'
  | 'settings'

interface OnboardingData {
  name: string
  mainlyBuild: string
  primaryStack: string[]
  vibeCodeTool: string[]
  useCase: string[]
  timestamp: string
}

interface PromptItem {
  id: string
  title: string
  systemPrompt: string
  tags: string[]
  author: string
}

export default function DashboardPage() {
  const router = useRouter()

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
  
  // Tab Navigation State
  const [activeTab, setActiveTab] = useState<NavTab>('overview')
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.1-flash-lite')
  
  // User Onboarding Data from LocalStorage
  const [userData, setUserData] = useState<OnboardingData | null>(null)
  const [userInitials, setUserInitials] = useState('VC')
  
  // Command Menu (Cmd+K)
  const [commandMenuOpen, setCommandMenuOpen] = useState(false)
  const [commandSearch, setCommandSearch] = useState('')
  const [commandIndex, setCommandIndex] = useState(0)
  
  // Responsive sidebar toggles
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  
  // System metrics stats
  const [stats, setStats] = useState({
    auditsRun: 12,
    docsGenerated: 8,
    promptsShared: 4,
    gasSaved: '4.2 Gwei'
  })

  // Tool 1: Code Reviewer States
  const [reviewCode, setReviewCode] = useState(`// Vulnerable API endpoint
async function handleUserLogin(req, res) {
  const { username, password } = req.body;
  
  // CRITICAL: Weak password comparison and SQL injection risk
  const user = await db.query("SELECT * FROM users WHERE username = '" + username + "'");
  
  if (user && user.password === password) {
    res.json({ success: true, token: "jwt-token-stub" });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
}`)
  const [reviewGuidelines, setReviewGuidelines] = useState({
    sql: true,
    baseui: false,
    perf: true,
    typescript: true
  })
  const [reviewLoading, setReviewLoading] = useState(false)
  const [reviewLoadingStep, setReviewLoadingStep] = useState(0)
  const [reviewResult, setReviewResult] = useState<any | null>(null)
  const [reviewStorageHash, setReviewStorageHash] = useState<string | null>(null)
  const [reviewStorageLoading, setReviewStorageLoading] = useState(false)
  const [reviewStorageError, setReviewStorageError] = useState<string | null>(null)
  const [roastMode, setRoastMode] = useState(false)
  const [nodeActivity, setNodeActivity] = useState<any[]>([])
  const [activityLoading, setActivityLoading] = useState(false)
  const [activityError, setActivityError] = useState<string | null>(null)
  const [walletAddress, setWalletAddress] = useState<string>('0x38369791360d59C0876011d74474919Ad37D9dd6')
  
  // Tool 2: Debugger States
  const [debugErrorInput, setDebugErrorInput] = useState(`TypeError: Cannot read properties of undefined (reading 'map')
    at ProjectList (components/project-list.tsx:45:18)
    at Page (app/dashboard/projects/page.tsx:22:12)`)
  const [debugLoading, setDebugLoading] = useState(false)
  const [debugLogSteps, setDebugLogSteps] = useState<string[]>([])
  const [debugResult, setDebugResult] = useState<any | null>(null)
  const [debugStorageHash, setDebugStorageHash] = useState<string | null>(null)
  const [debugStorageLoading, setDebugStorageLoading] = useState(false)
  const [debugStorageError, setDebugStorageError] = useState<string | null>(null)
  
  // Tool 3: Docs Generator States
  const [docsCodeInput, setDocsCodeInput] = useState(`export async function syncStorageGrid(payload: Record<string, any>, signature: string) {
  const header = createAuthHeader(signature);
  const response = await fetch("https://api.0g.storage/sync", {
    method: "POST",
    headers: { ...header, "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
}`)
  const [docsFormat, setDocsFormat] = useState<'jsdoc' | 'pydoc' | 'markdown' | 'readme'>('jsdoc')
  const [docsLoading, setDocsLoading] = useState(false)
  const [docsResult, setDocsResult] = useState('')
  const [docsCopied, setDocsCopied] = useState(false)
  const [docsStorageHash, setDocsStorageHash] = useState<string | null>(null)
  const [docsStorageLoading, setDocsStorageLoading] = useState(false)
  const [docsStorageError, setDocsStorageError] = useState<string | null>(null)

  // Tool 5: Commit Message Generator States
  const [commitInput, setCommitInput] = useState('')
  const [commitInputMode, setCommitInputMode] = useState<'diff' | 'plain'>('diff')
  const [commitConvention, setCommitConvention] = useState<'conventional' | 'plain' | 'gitmoji'>('conventional')
  const [commitLoading, setCommitLoading] = useState(false)
  const [commitResult, setCommitResult] = useState<{ short: string; detailed: string; conventional: string } | null>(null)
  const [commitStorageHash, setCommitStorageHash] = useState<string | null>(null)
  const [commitStorageLoading, setCommitStorageLoading] = useState(false)
  const [commitStorageError, setCommitStorageError] = useState<string | null>(null)

  // Tool 4: Prompt Registry States
  const [promptsList, setPromptsList] = useState<PromptItem[]>([
    {
      id: '1',
      title: 'SQL Optimizer & Sanitizer',
      systemPrompt: 'Refactor all raw SQL string interpolations into secure parameterized bindings for SQLite/Postgres. Ensure indexing suggestions are highlighted.',
      tags: ['Database', 'Security'],
      author: '0x8f2d...e4a1'
    },
    {
      id: '2',
      title: 'Next.js 16 Performance Audit',
      systemPrompt: 'Analyze React components for redundant rerenders, recommend React Server Components (RSC) patterns, and optimize async search parameter hooks.',
      tags: ['Next.js', 'React'],
      author: '0x3c9a...91b4'
    },
    {
      id: '3',
      title: 'Tailwind CSS v4 Refactor',
      systemPrompt: 'Identify deprecated Tailwind classes and convert them into the clean configuration-free Tailwind CSS v4 syntax rulesets.',
      tags: ['CSS', 'Tailwind'],
      author: '0x7e22...45f9'
    }
  ])
  const [newPromptTitle, setNewPromptTitle] = useState('')
  const [newPromptContent, setNewPromptContent] = useState('')
  const [newPromptTags, setNewPromptTags] = useState('')
  const [showAddPromptForm, setShowAddPromptForm] = useState(false)
  const [selectedPromptDetail, setSelectedPromptDetail] = useState<PromptItem | null>(null)

  // Tool 5: Skills Registry States
  const [skillsList, setSkillsList] = useState([
    { id: 'search', name: 'Web Search Agent', desc: 'Queries real-time web engines to extract docs and resolve version conflicts.', active: true },
    { id: 'fs', name: 'File System Operations', desc: 'Allows the agent to write local test files, scaffolds, and helper structures.', active: true },
    { id: 'vector', name: 'Vector Database Sync', desc: 'Syncs codebase signatures to high-speed retrieval databases.', active: false },
    { id: 'connector', name: 'Database Connector', desc: 'Allows dry-running raw SQL queries inside local mock storage containers.', active: false }
  ])
  const [terminalInput, setTerminalInput] = useState('')
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'Scaffold Core Runtime [v1.0.4]',
    'Connected to 0G Decentralized Grid Node 0x92f8a...33cd',
    'Type "help" to list available runtime instructions.',
    ''
  ])

  // Profile Copy indicators
  const [addressCopied, setAddressCopied] = useState(false)

  // Refs for auto-scrolling terminal & event listeners
  const terminalBottomRef = useRef<HTMLDivElement>(null)

  // 1. Fetch LocalStorage Data on Load
  useEffect(() => {
    const raw = localStorage.getItem('scaffold_onboarding')
    if (raw) {
      try {
        const parsed: OnboardingData = JSON.parse(raw)
        setUserData(parsed)
        if (parsed.name) {
          const initials = parsed.name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2)
          setUserInitials(initials || 'VC')
        }
      } catch (e) {
        console.error('Failed to parse onboarding local storage data', e)
      }
    }
  }, [])

  // 2. Command Menu keyboard listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandMenuOpen((prev) => !prev)
      }
      if (e.key === 'Escape') {
        setCommandMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // 3. Scroll terminal to bottom
  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [terminalLogs])

  // Reset local onboarding handler (for Settings)
  const handleResetOnboarding = () => {
    localStorage.removeItem('scaffold_onboarding')
    router.push('/')
  }

  // --- Commmand Menu Items ---
  const commands = [
    { name: 'Go to Overview', action: () => { setActiveTab('overview'); setCommandMenuOpen(false); } },
    { name: 'Go to Code Reviewer', action: () => { setActiveTab('reviewer'); setCommandMenuOpen(false); } },
    { name: 'Go to Commit Generator', action: () => { setActiveTab('commits'); setCommandMenuOpen(false); } },
    { name: 'Go to Debugger', action: () => { setActiveTab('debugger'); setCommandMenuOpen(false); } },
    { name: 'Go to Docs Generator', action: () => { setActiveTab('docs'); setCommandMenuOpen(false); } },
    { name: 'Go to Prompt Registry', action: () => { setActiveTab('prompts'); setCommandMenuOpen(false); } },
    { name: 'Go to Skills Registry', action: () => { setActiveTab('skills'); setCommandMenuOpen(false); } },
    { name: 'View My Profile', action: () => { setActiveTab('profile'); setCommandMenuOpen(false); } },
    { name: 'Open Workspace Settings', action: () => { setActiveTab('settings'); setCommandMenuOpen(false); } },
    { name: 'Reset Local Onboarding Vault', action: () => { handleResetOnboarding(); setCommandMenuOpen(false); } },
    { name: 'Copy Simulated Wallet Address', action: () => { handleCopyWalletAddress(); setCommandMenuOpen(false); } }
  ]

  const filteredCommands = commands.filter((c) =>
    c.name.toLowerCase().includes(commandSearch.toLowerCase())
  )

  const handleCommandKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCommandIndex((prev) => (prev + 1) % filteredCommands.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCommandIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (filteredCommands[commandIndex]) {
        filteredCommands[commandIndex].action()
        setCommandSearch('')
        setCommandIndex(0)
      }
    }
  }

  // Copy wallet helper
  const handleCopyWalletAddress = () => {
    navigator.clipboard.writeText(walletAddress)
    setAddressCopied(true)
    setTimeout(() => setAddressCopied(false), 2000)
  }

  // --- Run Code Reviewer Simulation ---
  const runCodeReview = async () => {
    if (!reviewCode.trim()) return
    setReviewLoading(true)
    setReviewLoadingStep(0)
    setReviewResult(null)
    setReviewStorageHash(null)
    setReviewStorageError(null)

    const steps = [
      'Establishing connection with AI node...',
      'Computing AST checks...',
      'Running AI security audit...'
    ]
    let currentStep = 0
    const stepInterval = setInterval(() => {
      setReviewLoadingStep(currentStep)
      if (currentStep < steps.length - 1) currentStep++
    }, 1000)

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool: 'reviewer',
          model: selectedModel,
          inputCode: reviewCode,
          options: { guidelines: reviewGuidelines },
          roastMode: roastMode
        })
      })

      clearInterval(stepInterval)

      if (!response.ok) {
        throw new Error(await response.text())
      }

      const data = await response.json()
      if (data.rawText && data.parseError) {
        setReviewResult({
          score: 0,
          vulnerabilities: [
            {
              id: 1,
              line: 1,
              severity: 'MEDIUM',
              title: 'Auditor Parse Error',
              description: 'AI model returned non-JSON structure. Raw output:\n' + data.rawText,
              targetText: '',
              suggestedText: ''
            }
          ],
          cleanCode: '// Review failed to format structured code.'
        })
      } else {
        let normalized = data
        if (Array.isArray(data)) {
          normalized = {
            score: Math.max(0, 100 - data.length * 15),
            vulnerabilities: data,
            cleanCode: reviewCode
          }
        } else if (!data || typeof data !== 'object') {
          normalized = {
            score: 100,
            vulnerabilities: [],
            cleanCode: reviewCode
          }
        } else {
          normalized = {
            score: typeof data.score === 'number' ? data.score : 100,
            vulnerabilities: Array.isArray(data.vulnerabilities) ? data.vulnerabilities : [],
            cleanCode: typeof data.cleanCode === 'string' ? data.cleanCode : reviewCode
          }
        }
        setReviewResult(normalized)
      }
      setStats((s) => ({ ...s, auditsRun: s.auditsRun + 1 }))
    } catch (error: any) {
      console.error(error)
      alert('Error running review: ' + (error.message || error))
    } finally {
      setReviewLoading(false)
    }
  }

  // --- Run Debugger ---
  const runDiagnose = async () => {
    if (!debugErrorInput.trim()) return
    setDebugLoading(true)
    setDebugResult(null)
    setDebugStorageHash(null)
    setDebugStorageError(null)
    setDebugLogSteps([
      'Connecting to AI trace resolver...',
      'Submitting stack trace context...'
    ])

    const consoleMessages = [
      'Analyzing stack frame elements...',
      'Matching community issue archives...',
      'Verifying variables references...',
      'Synthesizing fix...'
    ]
    let index = 0
    const logInterval = setInterval(() => {
      if (index < consoleMessages.length) {
        setDebugLogSteps((prev) => [...prev, `[0G-RESOLVER] ${consoleMessages[index]}`])
        index++
      } else {
        clearInterval(logInterval)
      }
    }, 600)

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool: 'debugger',
          model: selectedModel,
          inputCode: debugErrorInput
        })
      })

      clearInterval(logInterval)

      if (!response.ok) {
        throw new Error(await response.text())
      }

      const data = await response.json()
      if (data.rawText && data.parseError) {
        setDebugResult({
          errorType: 'TraceError',
          rootCause: 'Failed to yield JSON trace. Raw output:\n' + data.rawText,
          file: 'Unknown',
          line: 0,
          oldCode: '',
          newCode: ''
        })
      } else {
        setDebugResult(data)
      }
    } catch (error: any) {
      console.error(error)
      alert('Error running diagnostics: ' + (error.message || error))
    } finally {
      setDebugLoading(false)
    }
  }

  // --- Run Docs Generator ---
  const runDocsGenerate = async () => {
    if (!docsCodeInput.trim()) return
    setDocsLoading(true)
    setDocsResult('')
    setDocsStorageHash(null)
    setDocsStorageError(null)

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool: 'docs',
          model: selectedModel,
          inputCode: docsCodeInput,
          options: { format: docsFormat }
        })
      })

      if (!response.ok) {
        throw new Error(await response.text())
      }

      const data = await response.json()
      setDocsResult(data.output || '')
      setStats((s) => ({ ...s, docsGenerated: s.docsGenerated + 1 }))
    } catch (error: any) {
      console.error(error)
      alert('Error generating docs: ' + (error.message || error))
    } finally {
      setDocsLoading(false)
    }
  }

  // Copy Docs Generator output helper
  const handleCopyDocs = () => {
    navigator.clipboard.writeText(docsResult)
    setDocsCopied(true)
    setTimeout(() => setDocsCopied(false), 2000)
  }

  // 0G Storage Upload Handlers
  const handleStoreReview = async () => {
    if (!reviewResult) return
    setReviewStorageLoading(true)
    setReviewStorageError(null)
    try {
      const payload = {
        type: roastMode ? 'roast' : 'reviewer',
        reviewCode,
        reviewResult
      }
      const response = await fetch('/api/storage/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: JSON.stringify(payload) })
      })
      if (!response.ok) {
        throw new Error(await response.text())
      }
      const data = await response.json()
      setReviewStorageHash(data.rootHash)
    } catch (err: any) {
      console.error(err)
      setReviewStorageError(err.message || String(err))
    } finally {
      setReviewStorageLoading(false)
    }
  }

  const handleStoreDebug = async () => {
    if (!debugResult) return
    setDebugStorageLoading(true)
    setDebugStorageError(null)
    try {
      const payload = {
        type: 'debugger',
        debugErrorInput,
        debugResult
      }
      const response = await fetch('/api/storage/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: JSON.stringify(payload) })
      })
      if (!response.ok) {
        throw new Error(await response.text())
      }
      const data = await response.json()
      setDebugStorageHash(data.rootHash)
    } catch (err: any) {
      console.error(err)
      setDebugStorageError(err.message || String(err))
    } finally {
      setDebugStorageLoading(false)
    }
  }

  const handleStoreDocs = async () => {
    if (!docsResult) return
    setDocsStorageLoading(true)
    setDocsStorageError(null)
    try {
      const payload = {
        type: 'docs',
        docsCodeInput,
        docsFormat,
        docsResult
      }
      const response = await fetch('/api/storage/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: JSON.stringify(payload) })
      })
      if (!response.ok) {
        throw new Error(await response.text())
      }
      const data = await response.json()
      setDocsStorageHash(data.rootHash)
    } catch (err: any) {
      console.error(err)
      setDocsStorageError(err.message || String(err))
    } finally {
      setDocsStorageLoading(false)
    }
  }

  const copyShareLink = (rootHash: string) => {
    const shareUrl = `${window.location.origin}/r/${rootHash}`
    navigator.clipboard.writeText(shareUrl)
    alert(`Share Link copied: ${shareUrl}`)
  }

  const runCommitGenerator = async () => {
    if (!commitInput.trim()) return
    setCommitLoading(true)
    setCommitResult(null)
    setCommitStorageHash(null)
    setCommitStorageError(null)

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool: 'commits',
          model: selectedModel,
          inputCode: commitInput,
          options: {
            mode: commitInputMode,
            convention: commitConvention
          }
        })
      })

      if (!response.ok) {
        throw new Error(await response.text())
      }

      const data = await response.json()
      if (data.error) {
        throw new Error(data.error)
      }

      setCommitResult(data)
    } catch (err: any) {
      console.error("Failed to generate commit messages:", err)
      alert(`Error generating commit message: ${err.message || String(err)}`)
    } finally {
      setCommitLoading(false)
    }
  }

  const storeCommitPermanently = async () => {
    if (!commitResult) return
    setCommitStorageLoading(true)
    setCommitStorageError(null)
    
    try {
      const payload = {
        type: 'commits',
        commitResult,
        input: commitInput,
        inputMode: commitInputMode,
        convention: commitConvention,
        timestamp: Date.now()
      }
      
      const response = await fetch('/api/storage/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: JSON.stringify(payload) })
      })

      if (!response.ok) {
        throw new Error(await response.text())
      }

      const data = await response.json()
      if (data.rootHash) {
        setCommitStorageHash(data.rootHash)
      } else {
        throw new Error('Failed to retrieve Merkle Root Hash')
      }
    } catch (err: any) {
      console.error(err)
      setCommitStorageError(err.message || String(err))
    } finally {
      setCommitStorageLoading(false)
    }
  }

  const fetchNodeActivity = async () => {
    setActivityLoading(true)
    setActivityError(null)
    try {
      const response = await fetch('/api/storage/activity')
      if (!response.ok) {
        throw new Error(await response.text())
      }
      const data = await response.json()
      if (data.success && data.activity) {
        setNodeActivity(data.activity)
        if (data.walletAddress) {
          setWalletAddress(data.walletAddress)
        }
      } else {
        throw new Error('Malformed node activity response')
      }
    } catch (err: any) {
      console.error("Failed to load node activity:", err)
      setActivityError(err.message || String(err))
    } finally {
      setActivityLoading(false)
    }
  }

  useEffect(() => {
    fetchNodeActivity()
  }, [])

  // --- Add Prompt Handler ---
  const handleAddPrompt = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPromptTitle.trim() || !newPromptContent.trim()) return

    const tags = newPromptTags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0)

    const newPrompt: PromptItem = {
      id: Date.now().toString(),
      title: newPromptTitle,
      systemPrompt: newPromptContent,
      tags: tags.length ? tags : ['General'],
      author: '0x5c7f...e33'
    }

    setPromptsList([newPrompt, ...promptsList])
    setNewPromptTitle('')
    setNewPromptContent('')
    setNewPromptTags('')
    setShowAddPromptForm(false)
    setStats((s) => ({ ...s, promptsShared: s.promptsShared + 1 }))
  }

  // --- Terminal Command Sandbox Simulation ---
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!terminalInput.trim()) return

    const input = terminalInput.trim().toLowerCase()
    const parts = input.split(' ')
    const cmd = parts[0]

    let response: string[] = []

    if (cmd === 'help') {
      response = [
        'Available instructions:',
        '  list            Lists all registered system skills',
        '  status          Displays connection and gas health outputs',
        '  run [skill_id]  Dry-runs the specific skill and signs output',
        '  info            Outputs simulated Scaffold compiler version info',
        '  clear           Clears terminal logs'
      ]
    } else if (cmd === 'list') {
      response = [
        'Installed System Skills:',
        ...skillsList.map((s) => `  [${s.active ? 'ACTIVE' : 'INACTIVE'}] ${s.id} - ${s.name}`)
      ]
    } else if (cmd === 'status') {
      response = [
        'Connection Status: ONLINE',
        'Grid Node: 0x92f8a...33cd',
        'Storage Mode: Permanent IPFS Grid (0G)',
        `Active Tools: ${skillsList.filter(s => s.active).length} of ${skillsList.length}`,
        `Simulated Wallet Gas: ${stats.gasSaved}`
      ]
    } else if (cmd === 'info') {
      response = [
        'Scaffold Workspace Toolkit Compiler v1.0.4',
        'Author ID verified: ' + (userData?.name || 'Vibe Coder'),
        'System targets: Node (NextJS) 16, Base UI react components, Tailwind CSS v4'
      ]
    } else if (cmd === 'clear') {
      setTerminalLogs([])
      setTerminalInput('')
      return
    } else if (cmd === 'run') {
      const target = parts[1]
      if (!target) {
        response = ['Error: Please specify a skill name to run. E.g., "run search"']
      } else {
        const found = skillsList.find((s) => s.id === target)
        if (!found) {
          response = [`Error: Skill "${target}" not found. Type "list" to view available skills.`]
        } else if (!found.active) {
          response = [`Error: Skill "${target}" is disabled. Toggle it active in the panel above first.`]
        } else {
          response = [
            `[RUNNING] Executing skill "${found.name}" on isolated node...`,
            `[0G-NODE] Syncing storage blocks with verifiable audit trail...`,
            `[COMPLETED] Done. Signed output receipt hash: 0x${Math.random().toString(16).substr(2, 8)}...8e11`
          ]
        }
      }
    } else {
      response = [`Unknown instruction: "${cmd}". Type "help" to view available runtime commands.`]
    }

    setTerminalLogs((prev) => [...prev, `> ${terminalInput}`, ...response, ''])
    setTerminalInput('')
  }

  return (
    <div className="flex h-screen w-screen bg-[#070b1e] font-sans text-slate-800 antialiased overflow-hidden">
      
      {/* 1. DARK SIDEBAR */}
      <aside
        className={`flex flex-col justify-between border-r border-[#181c35] bg-[#090d22] transition-all duration-300 relative z-30 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 ${sidebarCollapsed ? 'w-[68px]' : 'w-[220px]'} fixed md:static h-full`}
      >
        <div className="flex flex-col pt-6 px-4">
          
          {/* Logo Mark and Collapse Toggle */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5 group cursor-pointer">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 transition-all duration-300">
                <HugeiconsIcon
                  icon={Grid3X3Icon}
                  size={18}
                  className="text-accent rotate-45"
                />
              </div>
              {!sidebarCollapsed && (
                <span className="font-display text-lg font-extrabold tracking-tight text-white select-none">
                  Scaffold
                </span>
              )}
            </div>

            {/* Collapse button on desktop */}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden md:flex items-center justify-center w-5 h-5 rounded border border-white/10 hover:border-white/20 text-slate-400 hover:text-white transition-colors"
            >
              <HugeiconsIcon icon={sidebarCollapsed ? ArrowRight01Icon : ArrowLeft01Icon} size={10} />
            </button>
          </div>

          {/* Cmd+K Search Trigger */}
          <button
            onClick={() => setCommandMenuOpen(true)}
            className="flex items-center justify-between px-3 py-2 rounded-lg border border-white/[0.08] hover:border-white/[0.15] bg-white/[0.02] text-xs text-slate-400 hover:text-slate-200 transition-all text-left mb-6 outline-none focus:ring-1 focus:ring-accent/50 w-full"
          >
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={Search01Icon} size={13} className="text-slate-400" />
              {!sidebarCollapsed && <span>Quick search...</span>}
            </div>
            {!sidebarCollapsed && (
              <kbd className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-white font-bold leading-none select-none">
                ⌘K
              </kbd>
            )}
          </button>

          {/* NAV SECTION: Tools */}
          <div className="space-y-1.5 mb-6">
            <div className="px-2 text-[9px] uppercase font-bold tracking-widest text-slate-500 font-mono mb-2">
              {!sidebarCollapsed ? 'Tools' : 'T'}
            </div>
            {[
              { id: 'overview', name: 'Overview', icon: Home01Icon },
              { id: 'reviewer', name: 'Code Reviewer', icon: CodeIcon },
              { id: 'commits', name: 'Commit Generator', icon: GitCommitIcon },
              { id: 'debugger', name: 'Debugger', icon: TerminalIcon },
              { id: 'docs', name: 'Docs Generator', icon: FileCodeIcon },
              { id: 'prompts', name: 'Prompt Registry', icon: StickyNote01Icon },
              { id: 'skills', name: 'Skills Registry', icon: ToggleOnIcon }
            ].map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as NavTab)
                    setMobileSidebarOpen(false)
                  }}
                  className={`flex items-center w-full px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-200 relative group cursor-pointer ${
                    active
                      ? 'bg-white/[0.06] text-white'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]'
                  }`}
                  title={sidebarCollapsed ? tab.name : undefined}
                >
                  {/* Left accent bar on active menu */}
                  {active && (
                    <div className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded bg-accent" />
                  )}
                  <HugeiconsIcon
                    icon={tab.icon}
                    size={16}
                    className={`transition-colors ${active ? 'text-accent' : 'text-slate-400 group-hover:text-slate-200'} ${
                      !sidebarCollapsed ? 'mr-3' : 'mx-auto'
                    }`}
                  />
                  {!sidebarCollapsed && <span>{tab.name}</span>}
                </button>
              )
            })}
          </div>

          {/* NAV SECTION: Account */}
          <div className="space-y-1.5">
            <div className="px-2 text-[9px] uppercase font-bold tracking-widest text-slate-500 font-mono mb-2">
              {!sidebarCollapsed ? 'Account' : 'A'}
            </div>
            {[
              { id: 'profile', name: 'Profile', icon: UserIcon },
              { id: 'settings', name: 'Settings', icon: Settings01Icon }
            ].map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as NavTab)
                    setMobileSidebarOpen(false)
                  }}
                  className={`flex items-center w-full px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-200 relative group cursor-pointer ${
                    active
                      ? 'bg-white/[0.06] text-white'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]'
                  }`}
                  title={sidebarCollapsed ? tab.name : undefined}
                >
                  {active && (
                    <div className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded bg-accent" />
                  )}
                  <HugeiconsIcon
                    icon={tab.icon}
                    size={16}
                    className={`transition-colors ${active ? 'text-accent' : 'text-slate-400 group-hover:text-slate-200'} ${
                      !sidebarCollapsed ? 'mr-3' : 'mx-auto'
                    }`}
                  />
                  {!sidebarCollapsed && <span>{tab.name}</span>}
                </button>
              )
            })}
          </div>

        </div>

        {/* BOTTOM USER INFO PANEL */}
        <div className="p-4 border-t border-[#181c35] bg-[#070b20]/60 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            {/* Initials Avatar */}
            <div className="w-8 h-8 rounded-full bg-accent/15 border border-accent/30 text-accent flex items-center justify-center text-xs font-bold font-mono tracking-tight shrink-0 select-none">
              {userInitials}
            </div>
            {!sidebarCollapsed && (
              <div className="flex flex-col overflow-hidden text-left">
                <span className="text-xs font-bold text-white truncate font-sans">
                  {userData?.name || 'Vibe Coder'}
                </span>
                <span className="text-[10px] text-slate-500 font-mono truncate uppercase tracking-wider">
                  {userData?.mainlyBuild || 'Everything'}
                </span>
              </div>
            )}
          </div>
        </div>

      </aside>

      {/* MOBILE BAR (For screen sizes <768px) */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-20 bg-slate-950/60 backdrop-blur-xs md:hidden"
        />
      )}

      {/* 2. MAIN WORKSPACE (Light / White Surface) */}
      <main className="flex-1 flex flex-col bg-[#fafafa] overflow-hidden relative">
        
        {/* TOP BAR / HEADER */}
        <header className="h-[60px] border-b border-slate-200/80 bg-white flex items-center justify-between px-6 md:px-10 shrink-0">
          
          {/* Mobile hamburger menu & View title */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="flex md:hidden items-center justify-center w-8 h-8 border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 transition-colors"
            >
              <HugeiconsIcon icon={Grid3X3Icon} size={18} />
            </button>
            <h1 className="font-display text-base font-extrabold text-slate-900 capitalize tracking-tight select-none">
              {activeTab === 'overview' ? 'workspace Overview' : activeTab === 'reviewer' ? 'Code Reviewer' : activeTab === 'commits' ? 'Commit Generator' : activeTab === 'debugger' ? 'runtime debugger' : activeTab === 'docs' ? 'Docs Generator' : activeTab === 'prompts' ? 'Prompt Registry' : activeTab === 'skills' ? 'Skills Registry' : activeTab === 'profile' ? 'Developer Profile' : 'Workspace Settings'}
            </h1>
          </div>

          {/* Top Bar Wallet/Decentralized status */}
          <div className="flex items-center gap-4">
            {/* Model/Provider Selector */}
            <div className="flex items-center gap-1.5 border border-slate-200 rounded-full bg-slate-50 px-3 py-1.5 shrink-0 select-none text-[10px] font-mono font-bold tracking-tight text-slate-500">
              <span className="text-slate-400">Model:</span>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="bg-transparent border-0 outline-none focus:ring-0 text-slate-800 cursor-pointer font-mono font-bold text-[10px] pr-1 py-0"
              >
                <option value="gemini-3.1-flash-lite">Gemini 3.1 Flash Lite</option>
                <option value="gemini-3-flash-preview">Gemini 3 Flash Preview</option>
                <option value="gemini-3.1-pro">Gemini 3.1 Pro</option>
                <option value="deepseek-v4-flash">DeepSeek v4 Flash</option>
                <option value="deepseek-v4-pro">DeepSeek v4 Pro</option>
              </select>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-[10px] font-mono font-bold tracking-tight text-slate-500 hover:bg-slate-100/80 transition-colors cursor-pointer select-none">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              <span>0G-GRID: Connected</span>
            </div>
            
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 text-white text-[10px] font-mono font-bold tracking-wider uppercase shadow-xs">
              <HugeiconsIcon icon={Wallet01Icon} size={12} className="text-accent" />
              <span>0G::{walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : '0x5c7f...'}</span>
            </div>
          </div>

        </header>

        {/* WORKSPACE VIEW WRAPPER */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scroll relative">
          
          {/* ========================================================
              A. VIEW: OVERVIEW
             ======================================================== */}
          {activeTab === 'overview' && (
            <div className="space-y-10 animate-fade-in">
              
              {/* Header Greeting */}
              <div className="space-y-1.5 text-left">
                <h2 className="font-display text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Welcome back, {userData?.name || 'Vibe Coder'}
                </h2>
                <p className="text-xs text-slate-500 font-sans tracking-tight">
                  Your verifiable workspace node is running. Audited repositories are safely stored on the 0G storage grid.
                </p>
              </div>

              {/* Grid of Tool Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    id: 'reviewer',
                    name: 'Code Reviewer',
                    desc: 'Decentralized code audits. Paste modules, detect SQL / logic flaws instantly.',
                    icon: CodeIcon
                  },
                  {
                    id: 'commits',
                    name: 'Commit Generator',
                    desc: 'Git commit message generator. Paste a diff or plain description, get standard-compliant variants.',
                    icon: GitCommitIcon
                  },
                  {
                    id: 'debugger',
                    name: 'Runtime Debugger',
                    desc: 'Console trace resolver. Paste error panics, resolve null checks with code diffs.',
                    icon: TerminalIcon
                  },
                  {
                    id: 'docs',
                    name: 'Docs Generator',
                    desc: 'JSDoc, Markdown, and README compilation workstation. Outputs generated docs instantly.',
                    icon: FileCodeIcon
                  },
                  {
                    id: 'prompts',
                    name: 'Prompt Registry',
                    desc: 'System prompt registry catalog. Build, attribe authorship, copy verified prompts.',
                    icon: StickyNote01Icon
                  },
                  {
                    id: 'skills',
                    name: 'Skills Registry',
                    desc: 'Modular agent skillsets. Toggle active plugins and access the simulator terminal.',
                    icon: ToggleOnIcon
                  }
                ].map((card) => (
                  <div
                    key={card.id}
                    onClick={() => setActiveTab(card.id as NavTab)}
                    className="p-6 bg-white border border-slate-200/80 hover:border-slate-800 rounded-xl hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between space-y-4 group cursor-pointer hover:shadow-sm"
                  >
                    <div className="space-y-3 text-left">
                      <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 transition-colors group-hover:bg-slate-900 group-hover:text-accent group-hover:border-slate-900 duration-300">
                        <HugeiconsIcon icon={card.icon} size={20} />
                      </div>
                      <h3 className="text-sm font-bold text-slate-950 font-display">
                        {card.name}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed font-sans">
                        {card.desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 group-hover:text-slate-950 transition-colors pt-2">
                      <span>Launch module</span>
                      <HugeiconsIcon icon={ArrowRight01Icon} size={10} className="transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Activity empty state section */}
              <div className="space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs uppercase tracking-widest font-bold font-mono text-slate-400">
                    Recent node activity
                  </h3>
                  <button
                    onClick={fetchNodeActivity}
                    disabled={activityLoading}
                    className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-md transition-colors cursor-pointer disabled:opacity-50 select-none"
                  >
                    <span>{activityLoading ? 'Syncing...' : 'Sync Activity'}</span>
                  </button>
                </div>

                {activityLoading && nodeActivity.length === 0 ? (
                  <div className="border border-slate-200 rounded-xl bg-white p-8 space-y-4 shadow-3xs">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="flex items-center justify-between animate-pulse">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-slate-100" />
                          <div className="space-y-1.5">
                            <div className="h-3 w-28 bg-slate-100 rounded" />
                            <div className="h-2 w-48 bg-slate-100 rounded" />
                          </div>
                        </div>
                        <div className="h-3 w-16 bg-slate-100 rounded" />
                      </div>
                    ))}
                  </div>
                ) : activityError && nodeActivity.length === 0 ? (
                  <div className="border border-red-100 bg-red-50/20 rounded-xl p-6 text-center space-y-3 shadow-3xs">
                    <span className="text-xs font-mono font-bold text-red-700 block">Failed to sync node logs</span>
                    <p className="text-[10px] text-red-500 max-w-sm mx-auto leading-normal">{activityError}</p>
                    <button
                      onClick={fetchNodeActivity}
                      className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white font-mono text-[9px] uppercase font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      Retry Connection
                    </button>
                  </div>
                ) : nodeActivity.length === 0 ? (
                  <div className="border border-dashed border-slate-200 rounded-xl bg-white p-12 flex flex-col items-center justify-center text-center space-y-3 shadow-3xs">
                    <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                      <HugeiconsIcon icon={Clock01Icon} size={18} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-slate-900">
                        Nothing here yet
                      </h4>
                      <p className="text-[11px] text-slate-400 max-w-xs font-sans leading-normal">
                        No submissions recorded on the Flow ledger in recent blocks.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-2xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-100 text-[9px] font-mono text-slate-400 uppercase tracking-widest select-none">
                            <th className="px-5 py-3 font-bold">Sender</th>
                            <th className="px-5 py-3 font-bold">Storage Root Hash</th>
                            <th className="px-5 py-3 font-bold">Payload Size</th>
                            <th className="px-5 py-3 font-bold">Block / Index</th>
                            <th className="px-5 py-3 font-bold text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {nodeActivity.map((act) => {
                            const isMe = act.sender.toLowerCase() === walletAddress.toLowerCase();
                            return (
                              <tr key={act.txHash + '-' + act.submissionIndex} className="hover:bg-slate-50/40 transition-colors">
                                <td className="px-5 py-3.5 align-middle">
                                  <div className="flex items-center gap-2">
                                    <span className={`h-1.5 w-1.5 rounded-full ${isMe ? 'bg-amber-500 animate-pulse' : 'bg-indigo-500'}`} />
                                    <span className="text-xs font-mono font-bold text-slate-700">
                                      {isMe ? 'You' : `${act.sender.slice(0, 6)}...${act.sender.slice(-4)}`}
                                    </span>
                                    {isMe && (
                                      <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold tracking-tight bg-amber-50 border border-amber-200 text-amber-700 uppercase">
                                        My Node
                                      </span>
                                    )}
                                  </div>
                                </td>
                                <td className="px-5 py-3.5 align-middle">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-xs font-mono text-slate-500" title={act.rootHash}>
                                      {act.rootHash.slice(0, 10)}...{act.rootHash.slice(-8)}
                                    </span>
                                    <button
                                      onClick={() => {
                                        navigator.clipboard.writeText(act.rootHash);
                                        alert('Root hash copied to clipboard!');
                                      }}
                                      className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                                      title="Copy Root Hash"
                                    >
                                      <HugeiconsIcon icon={ClipboardCopyIcon} size={11} />
                                    </button>
                                  </div>
                                </td>
                                <td className="px-5 py-3.5 align-middle">
                                  <span className="text-xs font-mono text-slate-500 font-bold">
                                    {(parseFloat(act.length) / 1024).toFixed(2)} KB
                                  </span>
                                </td>
                                <td className="px-5 py-3.5 align-middle">
                                  <div className="flex flex-col text-[10px] font-mono leading-tight">
                                    <span className="text-slate-600 font-extrabold">#{act.submissionIndex}</span>
                                    <span className="text-slate-400">Block {act.blockNumber}</span>
                                  </div>
                                </td>
                                <td className="px-5 py-3.5 align-middle text-right">
                                  <div className="flex items-center justify-end gap-2">
                                    <a
                                      href={`https://storagescan-galileo.0g.ai/file/${act.rootHash}`}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="px-2.5 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-[9px] font-mono font-bold text-slate-600 rounded-md transition-colors"
                                    >
                                      Scan
                                    </a>
                                    <a
                                      href={`/r/${act.rootHash}`}
                                      className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white text-[9px] font-mono font-bold rounded-md transition-colors"
                                    >
                                      Receipt
                                    </a>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

            </div>
          </div>
        )}

          {/* ========================================================
              B. VIEW: CODE REVIEWER
             ======================================================== */}
          {activeTab === 'reviewer' && (
            <div className="space-y-8 max-w-4xl mx-auto text-left animate-fade-in">
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Decentralized Code Auditor
                </h2>
                <p className="text-xs text-slate-500 leading-normal">
                  Write, paste, or load code files. Run AI guidelines checks. Verified outputs are stored on 0G storage ledger.
                </p>
              </div>

              {/* Code editor block */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                
                {/* Left Editor */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs">
                    <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>workspace_module.js</span>
                      <span className="text-[10px] text-slate-400">JavaScript</span>
                    </div>
                    <textarea
                      value={reviewCode}
                      onChange={(e) => setReviewCode(e.target.value)}
                      className="w-full h-[280px] p-5 font-mono text-xs text-slate-700 bg-white focus:outline-none custom-scroll leading-relaxed resize-none"
                    />
                  </div>
                  
                  {/* Run controls */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-slate-200 rounded-xl bg-slate-50">
                    <label className="flex items-center gap-2.5 cursor-pointer select-none">
                      <div className="relative inline-flex items-center">
                        <input
                          type="checkbox"
                          checked={roastMode}
                          onChange={(e) => setRoastMode(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="relative w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-500" />
                      </div>
                      <span className="text-xs font-bold font-mono text-slate-700 flex items-center gap-1">
                        Roast mode 🔥
                      </span>
                    </label>

                    <button
                      onClick={runCodeReview}
                      disabled={reviewLoading || !reviewCode.trim()}
                      className={`flex-1 sm:flex-none px-6 py-3.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider font-mono rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer`}
                    >
                      {reviewLoading ? (
                        <span className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full inline-block" />
                      ) : (
                        <HugeiconsIcon icon={CodeIcon} size={14} className="text-accent" />
                      )}
                      <span>
                        {reviewLoading
                          ? roastMode
                            ? 'Roasting payload...'
                            : 'Auditing payload...'
                          : roastMode
                          ? 'roast me'
                          : 'review code'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Right guidelines checkboxes */}
                <div className="p-5 border border-slate-200 rounded-xl bg-white space-y-4 text-left">
                  <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-slate-400">
                    Audit Guidelines
                  </h4>
                  <div className="space-y-3.5">
                    {[
                      { id: 'sql', title: 'SQL Injection Checks', desc: 'Guards interpolation checks.' },
                      { id: 'baseui', title: 'Base UI Strict Mode', desc: 'Validates strict input contracts.' },
                      { id: 'perf', title: 'RSC Rerender Perf', desc: 'Checks redundant dependencies.' },
                      { id: 'typescript', title: 'Strict Type Checks', desc: 'Flags dangerous implicit any.' }
                    ].map((g) => (
                      <label key={g.id} className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={(reviewGuidelines as any)[g.id]}
                          onChange={(e) =>
                            setReviewGuidelines({ ...reviewGuidelines, [g.id]: e.target.checked })
                          }
                          className="mt-1 h-3.5 w-3.5 border-slate-300 rounded text-slate-900 focus:ring-slate-900"
                        />
                        <div className="flex flex-col leading-tight select-none">
                          <span className="text-xs font-bold text-slate-800 group-hover:text-slate-950 transition-colors">
                            {g.title}
                          </span>
                          <span className="text-[10px] text-slate-400 leading-normal font-sans">
                            {g.desc}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

              </div>

              {/* Review Loading Steps */}
              {reviewLoading && (
                <div className="p-6 border border-slate-200 rounded-xl bg-white space-y-4 animate-pulse">
                  <div className="flex items-center gap-3">
                    <span className="animate-spin h-4 w-4 border-2 border-slate-900/30 border-t-slate-900 rounded-full inline-block" />
                    <h4 className="text-xs font-bold text-slate-900 font-mono">
                      Running 0G Secure Node Audit...
                    </h4>
                  </div>
                  <div className="space-y-2 text-slate-500 font-mono text-[10px] leading-relaxed">
                    {[
                      'Establishing verifiable secure handshake with 0G storage grid...',
                      'Computing SHA-256 binary hash signature for payload verification...',
                      'Parsing AST parameters & checking structural syntax guidelines...',
                      'Running AI Auditor models on isolated dev sandbox nodes...',
                      'Signing completed auditor certificate and writing storage root block...'
                    ].map((step, idx) => {
                      const completed = reviewLoadingStep > idx
                      const active = reviewLoadingStep === idx
                      return (
                        <div key={idx} className="flex items-center gap-2">
                          <span className={`h-1.5 w-1.5 rounded-full ${completed ? 'bg-emerald-500' : active ? 'bg-amber-500 animate-ping' : 'bg-slate-200'}`} />
                          <span className={completed ? 'text-slate-400 line-through' : active ? 'text-slate-900 font-bold' : 'text-slate-400'}>{step}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Review Result Output */}
              {reviewResult && (
                <div className="space-y-6 animate-slide-up">
                  
                  {/* Results Panel */}
                  <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs">
                    
                    {/* Diagnostic Summary Header */}
                    <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between flex-wrap gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold tracking-widest font-mono text-slate-400">
                          {roastMode ? '🔥 Savage Code Roast Output' : 'Audited Security Output'}
                        </span>
                        <h4 className="text-sm font-bold text-slate-950">
                          {roastMode ? 'The Roast' : 'Verifiable Audit Summary'}
                        </h4>
                      </div>
                      
                      {/* circular pill score */}
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] font-mono text-slate-400 font-bold uppercase">
                          Safety Score:
                        </span>
                        <span className={`px-3.5 py-1.5 text-xs font-mono font-extrabold rounded-full border shadow-2xs ${getScoreCircleClass(reviewResult.score)}`}>
                          {reviewResult.score} / 100
                        </span>
                      </div>
                    </div>

                    {/* Roast Verdict */}
                    {roastMode && reviewResult.verdict && (
                      <div className="p-6 border-b border-slate-100 bg-amber-50/30 text-left">
                        <div className="text-xs font-mono uppercase tracking-wider text-amber-600 font-extrabold mb-2 flex items-center gap-1.5">
                          <span>🔥 Roast Verdict</span>
                        </div>
                        <p className="text-sm md:text-base font-extrabold text-slate-900 leading-relaxed font-display border-l-4 border-amber-500 pl-3.5 py-1 italic bg-amber-500/5 rounded-r">
                          &ldquo;{reviewResult.verdict}&rdquo;
                        </p>
                      </div>
                    )}

                    {/* Flaws listings */}
                    <div className="p-6 space-y-6 divider-y divide-slate-100">
                      {reviewResult.vulnerabilities.map((vuln: any) => (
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

                          {/* Diff Comparison */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                            {/* Old */}
                            <div className="p-3 bg-red-50/20 border border-red-100 rounded-lg font-mono text-[10px] text-red-700 overflow-x-auto">
                              <div className="text-[8px] text-red-500 font-extrabold uppercase mb-1 font-mono">
                                Original Code
                              </div>
                              <pre className="font-mono"><code>{vuln.targetText}</code></pre>
                            </div>
                            {/* New */}
                            <div className="p-3 bg-emerald-50/20 border border-emerald-100 rounded-lg font-mono text-[10px] text-emerald-700 overflow-x-auto">
                              <div className="text-[8px] text-emerald-500 font-extrabold uppercase mb-1 font-mono">
                                Suggested Refactor
                              </div>
                              <pre className="font-mono"><code>{vuln.suggestedText}</code></pre>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Refactored Clean Code Result */}
                  <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs">
                    <div className="border-b border-slate-200 bg-slate-50 px-5 py-3 flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>Clean Version (Verifiable Signed Output)</span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(reviewResult.cleanCode)
                          alert('Clean code copied to clipboard!')
                        }}
                        className="flex items-center gap-1 text-slate-500 hover:text-slate-800 transition-colors font-bold uppercase text-[10px]"
                      >
                        <HugeiconsIcon icon={ClipboardCopyIcon} size={12} />
                        <span>Copy Code</span>
                      </button>
                    </div>
                    <pre className="p-5 font-mono text-[11px] text-slate-700 bg-white overflow-x-auto leading-relaxed">
                      <code>{reviewResult.cleanCode}</code>
                    </pre>
                  </div>

                  {/* 0G Storage widget */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-3 text-left">
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${reviewStorageHash ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`} />
                      <span className="text-xs font-semibold text-slate-800">
                        {reviewStorageHash ? 'Stored permanently on 0G Storage' : 'Save this audit report permanently to the 0G decentralized ledger.'}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2 flex-wrap">
                      {reviewStorageError && (
                        <span className="text-[10px] text-red-500 font-semibold font-mono mr-2">{reviewStorageError}</span>
                      )}
                      
                      {!reviewStorageHash ? (
                        <button
                          onClick={handleStoreReview}
                          disabled={reviewStorageLoading}
                          className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider font-mono bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          {reviewStorageLoading ? (
                            <span className="animate-spin h-3 w-3 border-2 border-white/30 border-t-white rounded-full inline-block" />
                          ) : (
                            <HugeiconsIcon icon={CheckmarkCircle01Icon} size={12} className="text-accent" />
                          )}
                          <span>{reviewStorageLoading ? 'Uploading to 0G...' : 'Store Permanently'}</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => copyShareLink(reviewStorageHash)}
                            className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider font-mono bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                          >
                            <HugeiconsIcon icon={ClipboardCopyIcon} size={12} />
                            <span>Copy Share Link</span>
                          </button>

                          {roastMode && reviewResult.verdict && (
                            <button
                              onClick={() => {
                                const shareUrl = `${window.location.origin}/r/${reviewStorageHash}`
                                const tweetText = `Scaffold just roasted my code: '${reviewResult.verdict}' 💀 ${shareUrl}`
                                navigator.clipboard.writeText(tweetText)
                                alert('Roast tweet copied to clipboard!')
                              }}
                              className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider font-mono bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                            >
                              <span>Share Roast 🐦</span>
                            </button>
                          )}

                          <a
                            href={`https://storagescan-galileo.0g.ai/file/${reviewStorageHash}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-[10px] font-mono font-bold text-slate-600 rounded"
                          >
                            Verify (Scan)
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* ========================================================
              B.2 VIEW: COMMIT MESSAGE GENERATOR
             ======================================================== */}
          {activeTab === 'commits' && (
            <div className="space-y-8 max-w-4xl mx-auto text-left animate-fade-in">
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Commit Message Generator
                </h2>
                <p className="text-xs text-slate-500 leading-normal">
                  Paste a git diff or describe your changes in plain English. AI generates 3 standard-compliant message variants.
                </p>
              </div>

              {/* Two-panel Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                
                {/* Left Panel: Inputs */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs">
                    <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>Your changes</span>
                      <button
                        type="button"
                        onClick={() => setCommitInputMode(commitInputMode === 'diff' ? 'plain' : 'diff')}
                        className="px-2 py-0.5 border border-slate-200 hover:bg-slate-100 text-[10px] rounded transition-colors font-bold uppercase tracking-wider text-slate-600 cursor-pointer"
                      >
                        {commitInputMode === 'diff' ? 'Switch to Describe' : 'Switch to Git Diff'}
                      </button>
                    </div>
                    
                    <div className="p-4 bg-white space-y-3">
                      {commitInputMode === 'diff' ? (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Git Diff Input</label>
                          <textarea
                            value={commitInput}
                            onChange={(e) => setCommitInput(e.target.value)}
                            placeholder="Paste your git diff here (e.g. diff --git a/file.js b/file.js...)"
                            className="w-full h-[220px] p-4 font-mono text-xs text-slate-700 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-800 custom-scroll leading-relaxed resize-none"
                          />
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Describe in Plain English</label>
                          <textarea
                            value={commitInput}
                            onChange={(e) => setCommitInput(e.target.value)}
                            placeholder="e.g. Added login route helper, resolved a null check crash in user details avatar rendering, and updated tailwind CSS border styling on dashboard page."
                            className="w-full h-[140px] p-4 font-sans text-xs text-slate-700 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-800 custom-scroll leading-relaxed resize-none"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Controls */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-slate-200 rounded-xl bg-slate-50">
                    <div className="flex items-center gap-2 select-none">
                      <span className="text-xs font-bold font-mono text-slate-500 uppercase">Style:</span>
                      <select
                        value={commitConvention}
                        onChange={(e) => setCommitConvention(e.target.value as any)}
                        className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 font-sans font-semibold text-xs text-slate-800 cursor-pointer focus:outline-none focus:border-slate-800"
                      >
                        <option value="conventional">Conventional Commits</option>
                        <option value="plain">Plain</option>
                        <option value="gitmoji">Gitmoji</option>
                      </select>
                    </div>

                    <button
                      onClick={runCommitGenerator}
                      disabled={commitLoading || !commitInput.trim()}
                      className="flex-1 sm:flex-none px-6 py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider font-mono rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                    >
                      {commitLoading ? (
                        <span className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full inline-block" />
                      ) : (
                        <HugeiconsIcon icon={GitCommitIcon} size={14} className="text-accent" />
                      )}
                      <span>{commitLoading ? 'Analyzing diff...' : 'generate commit message'}</span>
                    </button>
                  </div>
                </div>

                {/* Right Panel: Output */}
                <div className="p-5 border border-slate-200 rounded-xl bg-white space-y-5 text-left">
                  <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-slate-400">
                    Commit message
                  </h4>
                  
                  {!commitResult ? (
                    <div className="h-[280px] border border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-center p-6 space-y-2.5">
                      <div className="w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                        <HugeiconsIcon icon={GitCommitIcon} size={16} />
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-slate-800">No message generated</h5>
                        <p className="text-[10px] text-slate-400 max-w-[200px] leading-normal font-sans">
                          Paste your diff or describe your changes, then click generate.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Short Variant */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">
                          <span>1. Short</span>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(commitResult.short);
                              alert('Copied short commit message!');
                            }}
                            className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                            title="Copy variant"
                          >
                            <HugeiconsIcon icon={ClipboardCopyIcon} size={11} />
                          </button>
                        </div>
                        <pre className="p-3 bg-slate-50 border border-slate-100 rounded-lg font-mono text-[11px] text-slate-800 leading-normal overflow-x-auto select-all">
                          {commitResult.short}
                        </pre>
                      </div>

                      {/* Detailed Variant */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">
                          <span>2. Detailed</span>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(commitResult.detailed);
                              alert('Copied detailed commit message!');
                            }}
                            className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                            title="Copy variant"
                          >
                            <HugeiconsIcon icon={ClipboardCopyIcon} size={11} />
                          </button>
                        </div>
                        <pre className="p-3 bg-slate-50 border border-slate-100 rounded-lg font-mono text-[11px] text-slate-800 leading-normal overflow-x-auto whitespace-pre-wrap select-all max-h-[140px] custom-scroll">
                          {commitResult.detailed}
                        </pre>
                      </div>

                      {/* Conventional Variant */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">
                          <span>3. Conventional</span>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(commitResult.conventional);
                              alert('Copied conventional commit message!');
                            }}
                            className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                            title="Copy variant"
                          >
                            <HugeiconsIcon icon={ClipboardCopyIcon} size={11} />
                          </button>
                        </div>
                        <pre className="p-3 bg-slate-50 border border-slate-100 rounded-lg font-mono text-[11px] text-slate-800 leading-normal overflow-x-auto select-all">
                          {commitResult.conventional}
                        </pre>
                      </div>

                      {/* 0G permanent storage widget */}
                      <div className="pt-4 border-t border-slate-100 space-y-3">
                        {commitStorageHash ? (
                          <div className="space-y-2">
                            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 rounded-lg select-none">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              <span>0G STORAGE VERIFIED</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <a
                                href={`https://storagescan-galileo.0g.ai/file/${commitStorageHash}`}
                                target="_blank"
                                rel="noreferrer"
                                className="flex-1 text-center py-2 bg-white border border-slate-200 hover:bg-slate-50 text-[10px] font-mono font-bold text-slate-600 rounded-lg transition-colors cursor-pointer"
                              >
                                Scan Receipt
                              </a>
                              <button
                                onClick={() => copyShareLink(commitStorageHash)}
                                className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-mono font-bold rounded-lg transition-colors cursor-pointer"
                              >
                                Copy Link
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <button
                              onClick={storeCommitPermanently}
                              disabled={commitStorageLoading}
                              className="w-full py-2.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 disabled:opacity-50 text-[10px] font-mono font-extrabold uppercase tracking-widest text-slate-600 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-3xs"
                            >
                              {commitStorageLoading ? (
                                <span className="animate-spin h-3.5 w-3.5 border-2 border-slate-400 border-t-slate-800 rounded-full inline-block" />
                              ) : (
                                <HugeiconsIcon icon={Wallet01Icon} size={11} className="text-slate-500" />
                              )}
                              <span>{commitStorageLoading ? 'Publishing...' : 'Store Permanently'}</span>
                            </button>
                            {commitStorageError && (
                              <p className="text-[10px] text-red-500 text-center leading-normal">
                                {commitStorageError}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* ========================================================
              C. VIEW: RUNTIME DEBUGGER
             ======================================================== */}
          {activeTab === 'debugger' && (
            <div className="space-y-8 max-w-4xl mx-auto text-left animate-fade-in">
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Verifiable Runtime Debugger
                </h2>
                <p className="text-xs text-slate-500 leading-normal">
                  Paste traceback errors or runtime panic messages. The node traces execution memory lines and resolves root variables.
                </p>
              </div>

              {/* Stack trace input block */}
              <div className="space-y-4">
                <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs">
                  <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 text-[11px] font-mono text-slate-500">
                    stdin_trace.log
                  </div>
                  <textarea
                    value={debugErrorInput}
                    onChange={(e) => setDebugErrorInput(e.target.value)}
                    placeholder="Paste stack trace or execution panic log here..."
                    className="w-full h-[140px] p-5 font-mono text-xs text-slate-700 bg-white focus:outline-none custom-scroll leading-relaxed resize-none"
                  />
                </div>

                <button
                  onClick={runDiagnose}
                  disabled={debugLoading || !debugErrorInput.trim()}
                  className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider font-mono rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  {debugLoading ? (
                    <span className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full inline-block" />
                  ) : (
                    <HugeiconsIcon icon={TerminalIcon} size={14} className="text-accent" />
                  )}
                  <span>{debugLoading ? 'Tracing memory stacks...' : 'Diagnose Error'}</span>
                </button>
              </div>

              {/* Debug console log steps */}
              {debugLoading && (
                <div className="p-5 border border-[#181c35] bg-[#090d22] rounded-xl font-mono text-[11px] text-slate-300 space-y-1 shadow-md leading-relaxed">
                  <div className="text-[9px] text-accent uppercase font-bold tracking-widest mb-1.5">
                    Live Diagnostic Console Trace
                  </div>
                  {debugLogSteps.map((log, index) => (
                    <div key={index} className="truncate select-none">
                      {log}
                    </div>
                  ))}
                  <div className="flex items-center gap-1.5 pt-1 select-none">
                    <span className="animate-pulse h-2 w-2 rounded-full bg-accent" />
                    <span className="text-[10px] text-slate-500">Tracing AST modules...</span>
                  </div>
                </div>
              )}

              {/* Debug Output results */}
              {debugResult && (
                <div className="space-y-6 animate-slide-up">
                  <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs">
                    
                    {/* Header */}
                    <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between flex-wrap gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold tracking-widest font-mono text-red-600 font-extrabold">
                          Diagnostic Resolve Certificate
                        </span>
                        <h4 className="text-sm font-bold text-slate-950 font-display">
                          {debugResult.errorType} in {debugResult.file}:{debugResult.line}
                        </h4>
                      </div>
                      
                      <span className="px-3.5 py-1.5 text-xs font-mono font-extrabold rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-2xs">
                        RESOLVED
                      </span>
                    </div>

                    {/* Explanatory Body */}
                    <div className="p-6 space-y-6">
                      <div className="space-y-2">
                        <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wide font-mono">
                          Root Cause Analysis
                        </h5>
                        <p className="text-xs text-slate-500 leading-relaxed font-sans">
                          {debugResult.rootCause}
                        </p>
                      </div>

                      {/* Code patch */}
                      <div className="space-y-4 pt-2">
                        <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wide font-mono">
                          AST Correction Patch Diffs
                        </h5>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          
                          {/* Defunct */}
                          <div className="border border-red-100 rounded-lg overflow-hidden">
                            <div className="bg-red-50 px-3 py-1.5 text-[9px] font-mono text-red-600 font-extrabold border-b border-red-100 uppercase">
                              Defunct (Line {debugResult.line})
                            </div>
                            <pre className="p-4 bg-red-50/10 font-mono text-[10px] text-red-700 leading-relaxed overflow-x-auto">
                              <code>{debugResult.oldCode}</code>
                            </pre>
                          </div>

                          {/* Patched */}
                          <div className="border border-emerald-100 rounded-lg overflow-hidden">
                            <div className="bg-emerald-50 px-3 py-1.5 text-[9px] font-mono text-emerald-600 font-extrabold border-b border-emerald-100 uppercase">
                              Patched Resolution
                            </div>
                            <pre className="p-4 bg-emerald-50/10 font-mono text-[10px] text-emerald-700 leading-relaxed overflow-x-auto">
                              <code>{debugResult.newCode}</code>
                            </pre>
                          </div>

                        </div>
                      </div>

                      {/* 0G Storage widget */}
                      <div className="mt-6 p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-3 text-left">
                        <div className="flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full ${debugStorageHash ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`} />
                          <span className="text-xs font-semibold text-slate-800">
                            {debugStorageHash ? 'Stored permanently on 0G Storage' : 'Save this diagnostic receipt permanently to the 0G decentralized ledger.'}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2 flex-wrap">
                          {debugStorageError && (
                            <span className="text-[10px] text-red-500 font-semibold font-mono mr-2">{debugStorageError}</span>
                          )}
                          
                          {!debugStorageHash ? (
                            <button
                              onClick={handleStoreDebug}
                              disabled={debugStorageLoading}
                              className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider font-mono bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                            >
                              {debugStorageLoading ? (
                                <span className="animate-spin h-3 w-3 border-2 border-white/30 border-t-white rounded-full inline-block" />
                              ) : (
                                <HugeiconsIcon icon={CheckmarkCircle01Icon} size={12} className="text-accent" />
                              )}
                              <span>{debugStorageLoading ? 'Uploading to 0G...' : 'Store Permanently'}</span>
                            </button>
                          ) : (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => copyShareLink(debugStorageHash)}
                                className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider font-mono bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                              >
                                <HugeiconsIcon icon={ClipboardCopyIcon} size={12} />
                                <span>Copy Share Link</span>
                              </button>
                              <a
                                href={`https://storagescan-galileo.0g.ai/file/${debugStorageHash}`}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-[10px] font-mono font-bold text-slate-600 rounded"
                              >
                                Verify (Scan)
                              </a>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>

                  </div>
                </div>
              )}

            </div>
          )}

          {/* ========================================================
              D. VIEW: DOCS GENERATOR
             ======================================================== */}
          {activeTab === 'docs' && (
            <div className="space-y-8 max-w-4xl mx-auto text-left animate-fade-in">
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Immutable Docs Generator
                </h2>
                <p className="text-xs text-slate-500 leading-normal">
                  Convert code payloads into clean parameter schemas and export markdown. Saves output index references to 0G storage nodes.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                
                {/* Editor code block */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs">
                    <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 text-[11px] font-mono text-slate-500">
                      source_code.ts
                    </div>
                    <textarea
                      value={docsCodeInput}
                      onChange={(e) => setDocsCodeInput(e.target.value)}
                      className="w-full h-[220px] p-5 font-mono text-xs text-slate-700 bg-white focus:outline-none custom-scroll leading-relaxed resize-none"
                    />
                  </div>

                  <button
                    onClick={runDocsGenerate}
                    disabled={docsLoading || !docsCodeInput.trim()}
                    className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider font-mono rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                  >
                    {docsLoading ? (
                      <span className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full inline-block" />
                    ) : (
                      <HugeiconsIcon icon={FileCodeIcon} size={14} className="text-accent" />
                    )}
                    <span>{docsLoading ? 'Generating docs payload...' : 'Generate Documentation'}</span>
                  </button>
                </div>

                {/* Configuration side card */}
                <div className="p-5 border border-slate-200 rounded-xl bg-white space-y-4">
                  <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-slate-400">
                    Documentation Format
                  </h4>
                  <div className="space-y-2">
                    {[
                      { id: 'jsdoc', label: 'JSDoc Block Specs' },
                      { id: 'pydoc', label: 'Python Google Style Doc' },
                      { id: 'markdown', label: 'Markdown API Tables' },
                      { id: 'readme', label: 'Project README.md Section' }
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setDocsFormat(f.id as any)}
                        className={`w-full text-left px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors border cursor-pointer ${
                          docsFormat === f.id
                            ? 'bg-slate-900 border-slate-900 text-white'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Output Result */}
              {docsResult && (
                <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs animate-slide-up">
                  <div className="border-b border-slate-200 bg-slate-50 px-5 py-3 flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>Generated Schema Docs Output</span>
                    <button
                      onClick={handleCopyDocs}
                      className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-bold uppercase text-[10px] transition-colors"
                    >
                      <HugeiconsIcon icon={docsCopied ? CheckmarkCircle01Icon : ClipboardCopyIcon} size={13} className={docsCopied ? 'text-emerald-500' : ''} />
                      <span>{docsCopied ? 'Copied!' : 'Copy to Clipboard'}</span>
                    </button>
                  </div>
                  <pre className="p-5 font-mono text-[11px] text-slate-700 bg-white overflow-x-auto leading-relaxed text-left">
                    <code>{docsResult}</code>
                  </pre>

                  {/* 0G Storage widget */}
                  <div className="border-t border-slate-200 p-4 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-3 text-left">
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${docsStorageHash ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`} />
                      <span className="text-xs font-semibold text-slate-800">
                        {docsStorageHash ? 'Stored permanently on 0G Storage' : 'Save this document permanently to the 0G decentralized ledger.'}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2 flex-wrap">
                      {docsStorageError && (
                        <span className="text-[10px] text-red-500 font-semibold font-mono mr-2">{docsStorageError}</span>
                      )}
                      
                      {!docsStorageHash ? (
                        <button
                          onClick={handleStoreDocs}
                          disabled={docsStorageLoading}
                          className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider font-mono bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          {docsStorageLoading ? (
                            <span className="animate-spin h-3 w-3 border-2 border-white/30 border-t-white rounded-full inline-block" />
                          ) : (
                            <HugeiconsIcon icon={CheckmarkCircle01Icon} size={12} className="text-accent" />
                          )}
                          <span>{docsStorageLoading ? 'Uploading to 0G...' : 'Store Permanently'}</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => copyShareLink(docsStorageHash)}
                            className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider font-mono bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                          >
                            <HugeiconsIcon icon={ClipboardCopyIcon} size={12} />
                            <span>Copy Share Link</span>
                          </button>
                          <a
                            href={`https://storagescan-galileo.0g.ai/file/${docsStorageHash}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-[10px] font-mono font-bold text-slate-600 rounded"
                          >
                            Verify (Scan)
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* ========================================================
              E. VIEW: PROMPT REGISTRY
             ======================================================== */}
          {activeTab === 'prompts' && (
            <div className="space-y-8 max-w-5xl mx-auto text-left animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <h2 className="font-display text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    Prompt Registry Playground
                  </h2>
                  <p className="text-xs text-slate-500 leading-normal">
                    Store, test, and retrieve system prompts safely mapped to your identity signature on the 0G grid.
                  </p>
                </div>

                <button
                  onClick={() => setShowAddPromptForm(!showAddPromptForm)}
                  className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold font-mono uppercase tracking-wider rounded-lg flex items-center gap-1.5 shadow-xs transition-colors shrink-0 cursor-pointer"
                >
                  <HugeiconsIcon icon={Grid3X3Icon} size={12} className="text-accent" />
                  <span>{showAddPromptForm ? 'Hide Form' : 'Register New Prompt'}</span>
                </button>
              </div>

              {/* Add prompt form */}
              {showAddPromptForm && (
                <form
                  onSubmit={handleAddPrompt}
                  className="p-6 border border-slate-200 rounded-xl bg-white space-y-4 animate-slide-down"
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400">
                    Add custom template prompt
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold font-mono text-slate-400">
                        Prompt Title
                      </label>
                      <input
                        type="text"
                        required
                        value={newPromptTitle}
                        onChange={(e) => setNewPromptTitle(e.target.value)}
                        placeholder="e.g., Python Fast API Auditor"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-slate-800"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold font-mono text-slate-400">
                        Tags (comma separated)
                      </label>
                      <input
                        type="text"
                        value={newPromptTags}
                        onChange={(e) => setNewPromptTags(e.target.value)}
                        placeholder="e.g., API, Python, Security"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-slate-800"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold font-mono text-slate-400">
                      System Instructions Prompt Content
                    </label>
                    <textarea
                      required
                      value={newPromptContent}
                      onChange={(e) => setNewPromptContent(e.target.value)}
                      placeholder="e.g., Act as a Python API expert reviewer. Focus checks on routing signatures, middleware validations..."
                      className="w-full h-[100px] bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-900 focus:outline-none focus:border-slate-800 resize-none font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider font-mono rounded-lg transition-colors cursor-pointer"
                  >
                    Register System Prompt
                  </button>
                </form>
              )}

              {/* Grid list of prompts */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {promptsList.map((prompt) => (
                  <div
                    key={prompt.id}
                    onClick={() => setSelectedPromptDetail(prompt)}
                    className="p-5 bg-white border border-slate-200 hover:border-slate-800 rounded-xl hover:scale-[1.01] hover:shadow-sm transition-all duration-300 flex flex-col justify-between space-y-4 cursor-pointer text-left group"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {prompt.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-[9px] font-mono font-bold text-slate-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h4 className="text-xs font-bold text-slate-950 font-display">
                        {prompt.title}
                      </h4>

                      <p className="text-[11px] text-slate-500 leading-normal line-clamp-3 font-mono">
                        {prompt.systemPrompt}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[9px] font-mono text-slate-400">
                      <span>Auth: {prompt.author}</span>
                      <span className="text-slate-500 font-bold group-hover:underline uppercase text-[8px] tracking-wide">
                        View Details
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Prompt Detail Overlay Modal */}
              {selectedPromptDetail && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs">
                  <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden animate-slide-up text-left">
                    <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-[9px] uppercase font-bold tracking-widest font-mono text-slate-400">
                          System Prompt Configuration
                        </span>
                        <h4 className="text-sm font-bold text-slate-950 font-display">
                          {selectedPromptDetail.title}
                        </h4>
                      </div>
                      
                      <button
                        onClick={() => setSelectedPromptDetail(null)}
                        className="text-xs font-bold font-mono text-slate-400 hover:text-slate-900 border border-slate-200 hover:border-slate-400 rounded px-2.5 py-1 transition-colors cursor-pointer"
                      >
                        Close
                      </button>
                    </div>

                    <div className="p-6 space-y-4">
                      <div className="space-y-1.5">
                        <span className="text-[10px] uppercase font-bold font-mono text-slate-400">
                          System Instructions
                        </span>
                        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg font-mono text-[11px] text-slate-700 leading-relaxed max-h-[200px] overflow-y-auto custom-scroll">
                          {selectedPromptDetail.systemPrompt}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs font-mono pt-2 border-t border-slate-100">
                        <div>
                          <span className="text-slate-400 block text-[9px] uppercase font-bold">Authorship Wallet</span>
                          <span className="text-slate-700 font-semibold">{selectedPromptDetail.author}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[9px] uppercase font-bold">IPFS Hash Sync</span>
                          <span className="text-emerald-600 font-semibold">0g::prompt::hash</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-3">
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(selectedPromptDetail.systemPrompt)
                          alert('System prompt copied to clipboard!')
                        }}
                        className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider font-mono rounded-lg transition-colors cursor-pointer text-center"
                      >
                        Copy Prompt
                      </button>
                      <button
                        onClick={() => {
                          setActiveTab('reviewer')
                          setReviewCode(selectedPromptDetail.systemPrompt)
                          setSelectedPromptDetail(null)
                        }}
                        className="flex-1 py-2.5 border border-slate-200 hover:border-slate-800 text-slate-700 hover:text-slate-900 text-xs font-bold uppercase tracking-wider font-mono rounded-lg transition-colors cursor-pointer text-center"
                      >
                        Load in Reviewer
                      </button>
                    </div>

                  </div>
                </div>
              )}

            </div>
          )}

          {/* ========================================================
              F. VIEW: SKILLS REGISTRY
             ======================================================== */}
          {activeTab === 'skills' && (
            <div className="space-y-8 max-w-4xl mx-auto text-left animate-fade-in">
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Skills Registry Matrix
                </h2>
                <p className="text-xs text-slate-500 leading-normal">
                  Configure active modular system skills available to the Scaffold prompt environment, and dry-run execution commands inside the workspace node console.
                </p>
              </div>

              {/* Skills configurations switches */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skillsList.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-5 border border-slate-200 bg-white rounded-xl flex items-start justify-between gap-6 hover:shadow-2xs transition-shadow"
                  >
                    <div className="space-y-1.5 text-left">
                      <h4 className="text-xs font-bold text-slate-950 font-display flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${skill.active ? 'bg-accent' : 'bg-slate-300'}`} />
                        {skill.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 font-sans leading-normal">
                        {skill.desc}
                      </p>
                    </div>

                    {/* Simple toggle slider switch */}
                    <button
                      type="button"
                      onClick={() =>
                        setSkillsList(
                          skillsList.map((s) =>
                            s.id === skill.id ? { ...s, active: !s.active } : s
                          )
                        )
                      }
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-1 focus:ring-slate-400 ${
                        skill.active ? 'bg-slate-900' : 'bg-slate-200'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                          skill.active ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>

              {/* Interactive Mock Terminal */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-slate-400">
                  Scaffold Node Terminal
                </h4>
                
                <div className="border border-[#181c35] bg-[#090d22] rounded-xl overflow-hidden shadow-md flex flex-col h-[280px]">
                  
                  {/* Console Header */}
                  <div className="bg-[#070b20] border-b border-[#181c35] px-4 py-2 flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>scaffold@vault-0G ~ terminal</span>
                    <button
                      onClick={() => setTerminalLogs(['Console logs cleared.', ''])}
                      className="text-slate-500 hover:text-slate-300 font-bold uppercase text-[9px] transition-colors"
                    >
                      Clear Logs
                    </button>
                  </div>

                  {/* Logs area */}
                  <div className="flex-1 p-5 font-mono text-xs text-slate-300 overflow-y-auto custom-scroll space-y-1 text-left select-text">
                    {terminalLogs.map((log, index) => (
                      <div key={index} className="whitespace-pre-wrap leading-relaxed">
                        {log}
                      </div>
                    ))}
                    <div ref={terminalBottomRef} />
                  </div>

                  {/* Input form */}
                  <form
                    onSubmit={handleTerminalSubmit}
                    className="border-t border-[#181c35] bg-[#070b20]/40 px-4 py-2 flex items-center gap-2"
                  >
                    <span className="font-mono text-accent font-bold text-xs select-none">
                      $
                    </span>
                    <input
                      type="text"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="type 'help' to view available commands..."
                      className="flex-1 bg-transparent border-0 outline-none focus:ring-0 text-white font-mono text-xs py-1"
                    />
                  </form>

                </div>
              </div>

            </div>
          )}

          {/* ========================================================
              G. VIEW: PROFILE
             ======================================================== */}
          {activeTab === 'profile' && (
            <div className="space-y-8 max-w-4xl mx-auto text-left animate-fade-in">
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Developer Profile Summary
                </h2>
                <p className="text-xs text-slate-500 leading-normal">
                  View onboarding answers, active wallet integration settings, and decentralized storage receipts.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                
                {/* Profile Overview Card */}
                <div className="md:col-span-2 border border-slate-200 bg-white rounded-xl p-6 space-y-6">
                  
                  {/* Avatar & Name */}
                  <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
                    <div className="w-14 h-14 rounded-full bg-slate-900 text-accent border border-white/10 flex items-center justify-center text-lg font-bold font-mono tracking-tight shrink-0 select-none">
                      {userInitials}
                    </div>
                    <div className="space-y-0.5">
                      <h3 className="text-base font-extrabold text-slate-950 font-display">
                        {userData?.name || 'Vibe Coder'}
                      </h3>
                      <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">
                        {userData?.mainlyBuild || 'Everything'} Developer
                      </p>
                    </div>
                  </div>

                  {/* Onboarding Preferences Data details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                    
                    <div className="space-y-1">
                      <span className="text-slate-400 uppercase font-bold text-[10px] block font-mono">
                        Primary Stack
                      </span>
                      <span className="text-slate-800 font-semibold font-sans">
                        {userData?.primaryStack?.length
                          ? userData.primaryStack.join(', ')
                          : 'Next.js, React, Node.js'}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-slate-400 uppercase font-bold text-[10px] block font-mono">
                        Assistant Tools
                      </span>
                      <span className="text-slate-800 font-semibold font-sans">
                        {userData?.vibeCodeTool?.length
                          ? userData.vibeCodeTool.join(', ')
                          : 'Cursor, Claude Code'}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-slate-400 uppercase font-bold text-[10px] block font-mono">
                        Use Cases Target
                      </span>
                      <span className="text-slate-800 font-semibold font-sans">
                        {userData?.useCase?.length
                          ? userData.useCase.join(', ')
                          : 'Code reviews, debugging'}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-slate-400 uppercase font-bold text-[10px] block font-mono">
                        Vault Created Date
                      </span>
                      <span className="text-slate-800 font-mono font-medium">
                        {userData?.timestamp
                          ? new Date(userData.timestamp).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })
                          : 'June 19, 2026'}
                      </span>
                    </div>

                  </div>

                </div>

                {/* Right Wallet Status Card */}
                <div className="border border-slate-200 bg-white rounded-xl p-6 space-y-6 text-left">
                  <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-slate-400">
                    Wallet Storage
                  </h4>

                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                      <HugeiconsIcon icon={Wallet01Icon} size={20} />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 block uppercase font-mono font-bold">
                        0G Storage Address
                      </span>
                      <button
                        onClick={handleCopyWalletAddress}
                        className="font-mono text-xs text-slate-800 hover:text-slate-950 hover:underline flex items-center gap-1.5 text-left overflow-hidden w-full focus:outline-none"
                      >
                        <span className="truncate">{walletAddress}</span>
                        <HugeiconsIcon
                          icon={addressCopied ? CheckmarkCircle01Icon : ClipboardCopyIcon}
                          size={12}
                          className={`shrink-0 ${addressCopied ? 'text-emerald-500' : 'text-slate-400'}`}
                        />
                      </button>
                    </div>

                    {/* Stats counters */}
                    <div className="pt-4 border-t border-slate-100 space-y-3 text-xs font-mono">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Audits Synced</span>
                        <span className="font-bold text-slate-900">{stats.auditsRun}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Docs Pushed</span>
                        <span className="font-bold text-slate-900">{stats.docsGenerated}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Gas Saved</span>
                        <span className="font-bold text-emerald-600">{stats.gasSaved}</span>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ========================================================
              H. VIEW: SETTINGS
             ======================================================== */}
          {activeTab === 'settings' && (
            <div className="space-y-8 max-w-3xl mx-auto text-left animate-fade-in">
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Workspace Settings
                </h2>
                <p className="text-xs text-slate-500 leading-normal">
                  Configure AI prompt models, default execution scopes, and reset onboarding storage parameters.
                </p>
              </div>

              {/* Configurations Fields Card */}
              <div className="border border-slate-200 bg-white rounded-xl p-6 space-y-6">
                
                <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400 border-b border-slate-100 pb-3">
                  Assistant Preferences
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold font-mono text-slate-400 block">
                      Active AI Model
                    </label>
                    <select
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-slate-800"
                    >
                      <option value="gemini-3.1-flash-lite">Gemini 3.1 Flash Lite (Recommended)</option>
                      <option value="gemini-3-flash-preview">Gemini 3 Flash Preview</option>
                      <option value="gemini-3.1-pro">Gemini 3.1 Pro</option>
                      <option value="deepseek-v4-flash">DeepSeek v4 Flash</option>
                      <option value="deepseek-v4-pro">DeepSeek v4 Pro</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold font-mono text-slate-400 block">
                      System Vibe Mode
                    </label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-slate-800">
                      <option>Strict Senior Engineer</option>
                      <option>Cooperative Hacker Pair</option>
                      <option>Concise Compiler Stub</option>
                    </select>
                  </div>

                </div>

              </div>

              {/* Danger Zone Card */}
              <div className="border border-red-100 bg-red-50/10 rounded-xl p-6 space-y-5">
                
                <div className="space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-red-600">
                    Danger Zone
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-normal font-sans">
                    Resetting onboarding clears the verifiable local memory cache on your browser. You will be redirected to the setup steps screen upon execution.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetOnboarding}
                  className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold font-mono uppercase tracking-wider rounded-lg transition-colors cursor-pointer shadow-2xs"
                >
                  Reset Onboarding Cache
                </button>

              </div>

            </div>
          )}

        </div>

      </main>

      {/* ========================================================
          CMD+K SEARCH OVERLAY COMMAND MENU
         ======================================================== */}
      {commandMenuOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          {/* Overlay backdrop closer click handler */}
          <div
            onClick={() => setCommandMenuOpen(false)}
            className="absolute inset-0 cursor-default"
          />

          <div className="relative w-full max-w-lg bg-[#0e122d]/95 border border-[#232952] rounded-xl shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[360px]">
            
            {/* Input box */}
            <div className="px-4 py-3 border-b border-[#232952] bg-[#090c22] flex items-center gap-3 shrink-0">
              <HugeiconsIcon icon={Search01Icon} size={16} className="text-slate-400" />
              <input
                type="text"
                autoFocus
                value={commandSearch}
                onChange={(e) => {
                  setCommandSearch(e.target.value)
                  setCommandIndex(0)
                }}
                onKeyDown={handleCommandKeyDown}
                placeholder="Search tools or actions..."
                className="flex-1 bg-transparent border-0 outline-none focus:ring-0 text-white font-sans text-sm py-1 placeholder-slate-500"
              />
              <span className="text-[10px] font-mono text-slate-500 select-none">
                ESC
              </span>
            </div>

            {/* Options list */}
            <div className="flex-1 overflow-y-auto p-2 custom-scroll space-y-1">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, idx) => {
                  const selected = idx === commandIndex
                  return (
                    <button
                      key={cmd.name}
                      onClick={() => {
                        cmd.action()
                        setCommandSearch('')
                        setCommandIndex(0)
                      }}
                      onMouseEnter={() => setCommandIndex(idx)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold font-sans flex items-center justify-between transition-colors cursor-pointer ${
                        selected
                          ? 'bg-accent/15 text-accent border border-accent/20'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      <span>{cmd.name}</span>
                      {selected && (
                        <span className="text-[9px] font-mono text-accent/60 uppercase font-bold tracking-wider">
                          Execute Action ↵
                        </span>
                      )}
                    </button>
                  )
                })
              ) : (
                <div className="px-3 py-6 text-center text-xs text-slate-500 font-sans">
                  No matching tools or action commands found.
                </div>
              )}
            </div>

            {/* Footer tips */}
            <div className="bg-[#090c22] px-4 py-2 border-t border-[#232952] flex items-center justify-between text-[9px] font-mono text-slate-500 shrink-0 select-none">
              <span>Use arrows ↑↓ and Enter ↵ to navigate</span>
              <span>Scaffold Console v1.0.4</span>
            </div>

          </div>
        </div>
      )}

      {/* CUSTOM ANIMATION STYLES */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.25s ease-out forwards;
        }
        .animate-slide-up {
          animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-slide-down {
          animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

    </div>
  )
}
