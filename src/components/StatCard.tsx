import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: number | string
  hint: string
  icon: ReactNode
  tone: 'forest' | 'rust' | 'amber' | 'rose' | 'emerald'
}

const tones: Record<StatCardProps['tone'], { bar: string; icon: string }> = {
  forest: { bar: 'bg-forest-600', icon: 'text-forest-700' },
  rust: { bar: 'bg-rust-600', icon: 'text-rust-700' },
  amber: { bar: 'bg-amber-500', icon: 'text-amber-600' },
  rose: { bar: 'bg-rose-500', icon: 'text-rose-600' },
  emerald: { bar: 'bg-emerald-600', icon: 'text-emerald-700' },
}

export default function StatCard({ label, value, hint, icon, tone }: StatCardProps) {
  const palette = tones[tone]
  return (
    <div className="card relative overflow-hidden px-4 py-4 transition hover:-translate-y-0.5">
      <span className={`absolute inset-x-0 top-0 h-1 ${palette.bar}`} />
      <div className="mt-1 flex items-start justify-between gap-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{label}</p>
        <span className={`${palette.icon} shrink-0`}>{icon}</span>
      </div>
      <p className="display mt-2 text-[34px] font-semibold leading-none tabular-nums">{value}</p>
      <p className="mt-3 border-t border-line/70 pt-2.5 text-[11px] leading-4 text-muted">{hint}</p>
    </div>
  )
}
