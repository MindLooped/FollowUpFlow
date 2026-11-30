import { useEffect, useState } from 'react'
import {
  AlertTriangle, ArrowRight, BellRing, CalendarClock, Check, CheckCircle2,
  Clock3, FileText, Plus, UserPlus, Users,
} from 'lucide-react'
import Badge from '../components/Badge'
import EmptyState from '../components/EmptyState'
import StatCard from '../components/StatCard'
import { useToast } from '../components/Toast'
import { apiRequest } from '../lib/api'
import { avatarColor, formatDateTime, initials, priorityClass, relativeDate, statusClass } from '../lib/format'
import type { Activity, DashboardStats } from '../lib/types'

const activityIcons: Record<string, { icon: typeof Plus; className: string }> = {
  client_created: { icon: UserPlus, className: 'bg-forest-50 text-forest-600' },
  client_updated: { icon: Users, className: 'bg-rust-50 text-rust-600' },
  client_deleted: { icon: Users, className: 'bg-rose-50 text-rose-600' },
  followup_created: { icon: CalendarClock, className: 'bg-rust-50 text-rust-600' },
  followup_updated: { icon: FileText, className: 'bg-amber-50 text-amber-600' },
  followup_completed: { icon: CheckCircle2, className: 'bg-emerald-50 text-emerald-600' },
  followup_deleted: { icon: AlertTriangle, className: 'bg-rose-50 text-rose-600' },
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardStats | null>(null)
  const [error, setError] = useState('')
  const [completing, setCompleting] = useState<string | null>(null)
  const { notify } = useToast()

  const load = () => {
    setError('')
    apiRequest<DashboardStats>('/dashboard')
      .then(setData)
      .catch((err: Error) => setError(err.message))
  }

  useEffect(load, [])

  const complete = async (id: string) => {
    setCompleting(id)
    try {
      await apiRequest(`/followups/${id}/complete`, { method: 'POST' })
      notify('Follow-up marked as completed')
      load()
    } catch (err) {
      notify((err as Error).message, 'error')
    } finally {
      setCompleting(null)
    }
  }

  if (error) {
    return <div className="card p-6"><EmptyState icon={<AlertTriangle className="h-6 w-6" />} title="Could not load dashboard" description={error} action={<button className="btn-primary" onClick={load}>Try again</button>} /></div>
  }

  if (!data) return <DashboardSkeleton />

  const total = data.total_followups || 1
  const pipeline = [
    { label: 'Pending', value: data.pending_followups, className: 'bg-forest-600' },
    { label: 'Overdue', value: data.overdue_followups, className: 'bg-rose-500' },
    { label: 'Completed', value: data.completed_followups, className: 'bg-emerald-600' },
  ]

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-[22px] border border-line bg-[#fffdf8] px-6 py-6 shadow-card sm:px-8 sm:py-7">
        <div className="absolute right-6 top-6 hidden h-24 w-24 rotate-6 rounded-full border border-dashed border-forest-200 sm:block" />
        <div className="absolute right-12 top-12 hidden h-12 w-12 rounded-full bg-rust-100/70 sm:block" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Field notes / Desk overview</p>
            <h2 className="display mt-2 text-[34px] font-semibold leading-[1.05] sm:text-[44px]">Today&apos;s desk.</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
              A quiet place to see what Claude created, what needs a human reply, and what is already closed.
            </p>
          </div>
          <div className="relative z-10 note-card max-w-xs border-forest-200 bg-forest-50">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest-700">Working rule</p>
            <p className="mt-2 font-display text-sm leading-6 text-ink">Claude writes the notes. You make the calls.</p>
          </div>
        </div>
      </section>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard label="Total clients" value={data.total_clients} hint="Relationships you manage" icon={<Users className="h-[18px] w-[18px]" />} tone="forest" />
        <StatCard label="Pending" value={data.pending_followups} hint="Scheduled and on track" icon={<Clock3 className="h-[18px] w-[18px]" />} tone="rust" />
        <StatCard label="Completed" value={data.completed_followups} hint="Conversations closed" icon={<CheckCircle2 className="h-[18px] w-[18px]" />} tone="emerald" />
        <StatCard label="Overdue" value={data.overdue_followups} hint="Need immediate attention" icon={<AlertTriangle className="h-[18px] w-[18px]" />} tone="rose" />
        <StatCard label="Next 7 days" value={data.upcoming_reminders} hint="Upcoming reminders" icon={<BellRing className="h-[18px] w-[18px]" />} tone="amber" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-line bg-sand-50/70 px-5 py-4">
            <div>
              <p className="eyebrow">On the desk</p>
              <h3 className="display mt-1 text-xl font-semibold">Upcoming follow-ups</h3>
            </div>
            <a href="#/followups" className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-700 underline decoration-forest-200 underline-offset-4 hover:text-forest-800">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
          {data.upcoming_followups.length === 0 ? (
            <EmptyState icon={<CalendarClock className="h-6 w-6" />} title="Nothing due soon" description="Create a follow-up or ask Claude to schedule one for you." action={<a href="#/followups" className="btn-primary"><Plus className="h-4 w-4" /> New follow-up</a>} />
          ) : (
            <ul className="divide-y divide-line/80">
              {data.upcoming_followups.map((item) => (
                <li key={item.id} className="group flex items-center gap-4 px-5 py-4 transition hover:bg-sand-50/60">
                  <div className="flex w-12 shrink-0 flex-col items-center border-r border-line pr-3 text-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">{item.due_date.slice(5, 7)}</span>
                    <span className="font-display text-xl font-semibold leading-none text-ink">{item.due_date.slice(8, 10)}</span>
                  </div>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${avatarColor(item.client_name)}`}>{initials(item.client_name)}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-semibold text-ink">{item.title}</p>
                      <Badge className={priorityClass[item.priority]}>{item.priority}</Badge>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted">{item.client_name}{item.company ? ` · ${item.company}` : ''}</p>
                  </div>
                  <div className="hidden text-right sm:block">
                    <p className={`text-xs font-bold ${item.effective_status === 'overdue' ? 'text-rose-600' : 'text-forest-700'}`}>{relativeDate(item.due_date)}</p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted/70">Due</p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-forest-200 text-forest-700 transition hover:bg-forest-50 disabled:opacity-50"
                    onClick={() => void complete(item.id)}
                    disabled={completing === item.id}
                    aria-label={`Complete ${item.title}`}
                    title="Mark as completed"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="space-y-6">
          <section className="card p-5">
            <p className="eyebrow">The numbers</p>
            <h3 className="display mt-1 text-xl font-semibold">Follow-up pipeline</h3>
            <p className="mt-1 text-xs text-muted">{data.total_followups} total follow-ups logged</p>
            <div className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-sand-200">
              {pipeline.map((segment) => <div key={segment.label} className={segment.className} style={{ width: `${(segment.value / total) * 100}%` }} />)}
            </div>
            <div className="mt-4 space-y-2.5">
              {pipeline.map((segment) => (
                <div key={segment.label} className="flex items-center justify-between border-b border-line/60 pb-2 text-xs last:border-0 last:pb-0">
                  <span className="flex items-center gap-2 font-medium text-muted"><span className={`h-2.5 w-2.5 rounded-full ${segment.className}`} />{segment.label}</span>
                  <span className="font-display text-base font-semibold tabular-nums text-ink">{segment.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card overflow-hidden">
            <div className="border-b border-line bg-sand-50/70 px-5 py-4">
              <p className="eyebrow">Paper trail</p>
              <h3 className="display mt-1 text-xl font-semibold">Recent activity</h3>
            </div>
            {data.recent_activity.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-muted">No activity yet. Add a client to get started.</p>
            ) : (
              <ul className="divide-y divide-line/80">
                {data.recent_activity.slice(0, 5).map((item) => <ActivityRow key={item.id} item={item} />)}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

function ActivityRow({ item }: { item: Activity }) {
  const meta = activityIcons[item.action] || { icon: FileText, className: 'bg-sand-100 text-muted' }
  const Icon = meta.icon
  return (
    <li className="flex gap-3 px-5 py-3.5">
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${meta.className}`}><Icon className="h-4 w-4" /></span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-ink/85">{item.description}</p>
        <p className="mt-0.5 text-[11px] text-muted">{formatDateTime(item.created_at)}</p>
      </div>
      {item.followup_title && <Badge className={statusClass.pending}>Follow-up</Badge>}
    </li>
  )
}

function DashboardSkeleton() {
  return (
    <div className="space-y-7">
      <div className="card h-44 animate-pulse bg-sand-100" />
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => <div key={index} className="card h-36 animate-pulse bg-white" />)}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="card h-80 animate-pulse" />
        <div className="card h-80 animate-pulse" />
      </div>
    </div>
  )
}
