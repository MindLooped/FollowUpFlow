import { ArrowUpRight, Check, PlugZap, RefreshCw } from 'lucide-react'
import { NAV_ITEMS, type PageId } from './Sidebar'

interface HeaderProps {
  page: PageId
  onRefresh?: () => void
  refreshing?: boolean
  authRequired?: boolean
}

export default function Header({ page, onRefresh, refreshing, authRequired }: HeaderProps) {
  const item = NAV_ITEMS.find((nav) => nav.id === page) || NAV_ITEMS[0]
  const dateLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  })

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-[1280px] items-end justify-between gap-4 px-4 py-5 sm:px-6 lg:px-9">
        <div className="min-w-0">
          <p className="eyebrow">
            Workspace <span className="mx-1.5 text-muted/50">/</span> {item.label}
          </p>
          <h1 className="display mt-1 truncate text-[28px] font-semibold leading-none sm:text-[34px]">{item.label}</h1>
          <p className="mt-2 hidden text-xs font-medium text-muted sm:block">{dateLabel}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-forest-200 bg-forest-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-forest-700 sm:inline-flex" title="Claude connects through MCP; no AI APIs run inside the app.">
            <PlugZap className="h-3.5 w-3.5" /> MCP linked
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-muted md:inline-flex">
            <Check className="h-3.5 w-3.5 text-forest-600" /> {authRequired === undefined ? 'Connecting' : authRequired ? 'Protected' : 'Demo mode'}
          </span>
          {onRefresh && (
            <button type="button" className="btn-secondary px-3 py-2" onClick={onRefresh} disabled={refreshing} aria-label="Refresh data">
              <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">{refreshing ? 'Refreshing' : 'Refresh'}</span>
            </button>
          )}
          <a href="#/settings" className="hidden h-10 w-10 items-center justify-center rounded-xl border border-forest-700 bg-forest-700 text-sand-50 transition hover:bg-forest-800 sm:flex" aria-label="Open settings">
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
      <nav className="scrollbar-thin flex gap-1.5 overflow-x-auto border-t border-line/70 px-4 py-2.5 lg:hidden" aria-label="Mobile navigation">
        {NAV_ITEMS.map((nav) => {
          const Icon = nav.icon
          const active = nav.id === page
          return (
            <a key={nav.id} href={`#/${nav.id}`} className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition ${active ? 'bg-forest-700 text-sand-50' : 'text-muted hover:bg-sand-100'}`}>
              <Icon className="h-3.5 w-3.5" /> {nav.label}
            </a>
          )
        })}
      </nav>
    </header>
  )
}
