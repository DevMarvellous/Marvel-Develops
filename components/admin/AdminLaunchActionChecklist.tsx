'use client'

import { useEffect, useMemo, useState } from 'react'
import { Check, CheckSquare, Plus, RotateCcw, Trash2 } from 'lucide-react'

export interface MarvelActionTask {
  id: string
  group: 'Email & Brand Setup' | 'Outreach & Sales' | 'Content & Free Gifts' | 'Custom'
  label: string
  hint: string
}

const DEFAULT_TASKS: MarvelActionTask[] = [
  {
    id: 'md-email-tester',
    group: 'Email & Brand Setup',
    label: 'Test marvel@marveldevelops.com and hello@brandsor.xyz on mail-tester.com',
    hint: 'Send one plain test email from Hostinger Webmail and confirm a 9/10 or 10/10 score before sending cold emails.',
  },
  {
    id: 'md-portraits-pixel-ai',
    group: 'Email & Brand Setup',
    label: 'Send 2 more personal photos and switch AI Chatbot icon to pixelated face',
    hint: 'Add your 3 portraits to MarvelDevelops and replace the generic star icon in the AI widget with your pixel face.',
  },
  {
    id: 'md-payments-crossborder',
    group: 'Email & Brand Setup',
    label: 'Verify instant Naira and USD/GBP payment links before outreach',
    hint: 'Test Paystack/Flutterwave USD, Selar USD, Grey/Geegpay, or Wise so clients can pay 50% upfront in 60 seconds.',
  },
  {
    id: 'md-replace-brandsor-thumb',
    group: 'Email & Brand Setup',
    label: 'Replace public/work/brandsor.png with new obsidian-and-amber Brandsor screenshot',
    hint: 'Update the portfolio thumbnail on marveldevelops.com to match the live brandsor.xyz redesign.',
  },
  {
    id: 'md-case-studies-real',
    group: 'Outreach & Sales',
    label: 'Polish top 3 real builds into Problem, Built, and Result case studies',
    hint: 'Feature Harvester UK, Fraogo, and live n8n workflows. No more free full websites.',
  },
  {
    id: 'md-outreach-daily',
    group: 'Outreach & Sales',
    label: 'Send 10 personalized LinkedIn or plain-text cold emails per day',
    hint: 'Log every prospect in your Google Sheet CRM. Zero links or attachments in Email 1.',
  },
  {
    id: 'md-post-wrapped',
    group: 'Content & Free Gifts',
    label: 'Post your own LinkedIn Wrapped card and link marveldevelops.com/wrapped',
    hint: 'Share your 7-day or 365-day stats to drive organic signups and tool leads.',
  },
  {
    id: 'md-post-chatbot-gift',
    group: 'Content & Free Gifts',
    label: 'Post DM "CHATBOT" campaign for the free AI Website Chatbot guide',
    hint: 'Send people to marveldevelops.com/free/ai-website-chatbot-guide to collect emails and X followers.',
  },
]

const STORAGE_CHECKED_KEY = 'md_admin_action_checked_v2'
const STORAGE_CUSTOM_KEY = 'md_admin_action_custom_v1'

export function AdminLaunchActionChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>([])
  const [customTasks, setCustomTasks] = useState<MarvelActionTask[]>([])
  const [activeGroup, setActiveGroup] = useState<string>('All')
  const [newLabel, setNewLabel] = useState('')
  const [newHint, setNewHint] = useState('')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const savedChecked = localStorage.getItem(STORAGE_CHECKED_KEY)
      if (savedChecked) setCheckedIds(JSON.parse(savedChecked))
      const savedCustom = localStorage.getItem(STORAGE_CUSTOM_KEY)
      if (savedCustom) setCustomTasks(JSON.parse(savedCustom))
    } catch {
      // ignore localStorage read issues
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_CHECKED_KEY, JSON.stringify(checkedIds))
    } catch {
      // ignore
    }
  }, [checkedIds, hydrated])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(customTasks))
    } catch {
      // ignore
    }
  }, [customTasks, hydrated])

  const allTasks = useMemo(() => [...customTasks, ...DEFAULT_TASKS], [customTasks])

  const groups = useMemo(() => {
    const set = new Set<string>(['All'])
    allTasks.forEach((t) => set.add(t.group))
    return Array.from(set)
  }, [allTasks])

  const visibleTasks = useMemo(() => {
    if (activeGroup === 'All') return allTasks
    return allTasks.filter((t) => t.group === activeGroup)
  }, [allTasks, activeGroup])

  const completedCount = useMemo(
    () => allTasks.filter((t) => checkedIds.includes(t.id)).length,
    [allTasks, checkedIds]
  )

  const pct = allTasks.length > 0 ? Math.round((completedCount / allTasks.length) * 100) : 0

  const toggle = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const addCustomTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newLabel.trim()) return
    const item: MarvelActionTask = {
      id: `custom-${Date.now()}`,
      group: 'Custom',
      label: newLabel.trim(),
      hint: newHint.trim() || 'Custom personal brand task',
    }
    setCustomTasks((prev) => [item, ...prev])
    setNewLabel('')
    setNewHint('')
  }

  const removeCustomTask = (id: string) => {
    setCustomTasks((prev) => prev.filter((t) => t.id !== id))
    setCheckedIds((prev) => prev.filter((x) => x !== id))
  }

  return (
    <section className="rounded-2xl border border-border bg-white p-5 sm:p-7 shadow-sm space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-royal-blue/10 px-3 py-1 font-mono text-xs font-semibold text-royal-blue">
            <CheckSquare className="h-3.5 w-3.5" />
            Money-First Execution Checklist
          </span>
          <h2 className="mt-2 font-display text-xl sm:text-2xl font-black text-navy-deep">
            Outreach, Free Tools &amp; DM Lead-Magnet Tasks
          </h2>
          <p className="mt-1 font-sans text-xs sm:text-sm text-text-muted">
            Tick off tasks as you finish them (saved automatically on this device).
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-center">
          <div className="rounded-xl border border-border bg-gray-white px-3.5 py-2 text-right">
            <div className="font-mono text-xs font-bold text-navy-deep">
              {completedCount} / {allTasks.length} Done ({pct}%)
            </div>
            <div className="mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-royal-blue transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          {checkedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setCheckedIds([])}
              title="Reset ticks"
              className="inline-flex items-center gap-1 rounded-xl border border-border bg-white px-3 py-2 font-sans text-xs font-semibold text-text-mid hover:border-royal-blue hover:text-royal-blue"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {groups.map((grp) => {
          const active = grp === activeGroup
          return (
            <button
              key={grp}
              type="button"
              onClick={() => setActiveGroup(grp)}
              className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-bold transition-colors ${
                active
                  ? 'bg-navy-deep text-white'
                  : 'border border-border bg-gray-white text-text-mid hover:border-royal-blue hover:text-royal-blue'
              }`}
            >
              {grp}
            </button>
          )
        })}
      </div>

      {/* Quick Add Custom Task */}
      <form
        onSubmit={addCustomTask}
        className="flex flex-col gap-2.5 rounded-xl border border-border bg-gray-white p-3 sm:flex-row"
      >
        <input
          type="text"
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          placeholder="Add a custom task (e.g. Record 60s LinkedIn demo for Invoice Tool)..."
          className="flex-1 rounded-lg border border-border bg-white px-3 py-2 font-sans text-xs sm:text-sm text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:outline-none"
        />
        <input
          type="text"
          value={newHint}
          onChange={(e) => setNewHint(e.target.value)}
          placeholder="Optional note / link..."
          className="sm:w-56 rounded-lg border border-border bg-white px-3 py-2 font-sans text-xs sm:text-sm text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-royal-blue px-4 py-2 font-sans text-xs sm:text-sm font-bold text-white hover:bg-royal-blue-dark shrink-0"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </button>
      </form>

      {/* Tickable List */}
      <div className="divide-y divide-border rounded-xl border border-border overflow-hidden">
        {visibleTasks.map((task) => {
          const done = checkedIds.includes(task.id)
          const isCustom = task.id.startsWith('custom-')
          return (
            <div
              key={task.id}
              className={`flex items-start justify-between gap-3 p-4 transition-colors ${
                done ? 'bg-emerald-50/50' : 'bg-white hover:bg-slate-50/80'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(task.id)}
                className="flex flex-1 items-start gap-3.5 text-left"
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    done
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-300 bg-white text-transparent'
                  }`}
                >
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-royal-blue/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-royal-blue">
                      {task.group}
                    </span>
                  </div>
                  <p
                    className={`font-sans text-sm font-bold leading-snug ${
                      done ? 'line-through text-text-muted' : 'text-navy-deep'
                    }`}
                  >
                    {task.label}
                  </p>
                  <p className="font-sans text-xs leading-relaxed text-text-mid">{task.hint}</p>
                </div>
              </button>

              {isCustom && (
                <button
                  type="button"
                  onClick={() => removeCustomTask(task.id)}
                  title="Delete custom task"
                  className="rounded-lg p-1.5 text-text-muted hover:bg-red-50 hover:text-red-600 shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
