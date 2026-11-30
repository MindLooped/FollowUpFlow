import { useEffect, useState } from 'react'
import { CalendarClock, PlugZap } from 'lucide-react'
import Header from './components/Header'
import { NAV_ITEMS, pageFromHash, type PageId } from './components/Sidebar'
import { ToastProvider, useToast } from './components/Toast'
import { apiRequest } from './lib/api'
import type { ServerSettings } from './lib/types'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import FollowUps from './pages/FollowUps'
import Activity from './pages/Activity'
import Settings from './pages/Settings'

function Shell() {
  const [page, setPage] = useState<PageId>(() => pageFromHash(window.location.hash))
  const [refreshKey, setRefreshKey] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const [settings, setSettings] = useState<ServerSettings | null>(null)
  const { notify } = useToast()

  useEffect(() => {
    const sync = () => setPage(pageFromHash(window.location.hash))
    window.addEventListener('hashchange', sync)
    if (!window.location.hash) window.location.hash = '#/dashboard'
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    let active = true
    apiRequest<ServerSettings>('/settings')
      .then((data) => { if (active) setSettings(data) })
      .catch(() => {})
    return () => { active = false }
  }, [refreshKey])

  const refresh = () => {
    setRefreshing(true)
    setRefreshKey((current) => current + 1)
    window.setTimeout(() => setRefreshing(false), 700)
    notify('Data refreshed', 'info')
  }

  return (
    <div className="min-h-screen text-ink">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[272px] flex-col border-r border-line bg-[#fbf8f2]/95 px-5 py-7 lg:flex">
        <a href="#/dashboard" className="flex items-center gap-3 px-2">
          <span className="flex h-11 w-11 -rotate-3 items-center justify-center rounded-[14px] bg-forest-700 text-sand-50 shadow-[3px_3px_0_#d6c8ae]">
            <CalendarClock className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-[19px] font-semibold leading-none tracking-tight text-ink">FollowUpFlow</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Client desk</p>
          </div>
        </a>

        <div className="mx-2 mt-7 border-t border-line" />

        <nav className="mt-6 space-y-1.5" aria-label="Main navigation">
          {NAV_ITEMS.map((item, index) => {
            const Icon = item.icon
            const active = item.id === page
            return (
              <a
                key={item.id}
                href={`#/${item.id}`}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${active
                  ? 'bg-forest-700 text-sand-50 shadow-[2px_2px_0_#bcd5c2]'
                  : 'text-muted hover:bg-sand-100 hover:text-ink'}`}
              >
                <span className={`w-5 text-[10px] font-bold tabular-nums ${active ? 'text-forest-200' : 'text-muted/70'}`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Icon className={`h-[17px] w-[17px] ${active ? 'text-sand-50' : 'text-muted group-hover:text-forest-700'}`} />
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="mt-auto space-y-4">
          <div className="note-card relative rotate-1 border-rust-200 bg-rust-50">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-rust-700">
              <PlugZap className="h-4 w-4" /> Claude + MCP
            </div>
            <p className="mt-2 text-xs leading-5 text-ink/75">
              Ask Claude to add clients and follow-ups. Records land here for human review.
            </p>
            <a href="#/settings" className="mt-3 inline-block text-xs font-bold text-rust-700 underline decoration-rust-200 underline-offset-4 hover:text-rust-800">
              Connection setup
            </a>
          </div>
          <p className="px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted/70">
            FollowUpFlow MVP · {settings?.database === 'sqlite' ? 'Local database' : 'Supabase PostgreSQL'}
          </p>
        </div>
      </aside>

      <div className="lg:pl-[272px]">
        <Header page={page} onRefresh={refresh} refreshing={refreshing} authRequired={settings?.auth_required} />
        <main className="mx-auto max-w-[1280px] px-4 py-7 sm:px-6 lg:px-9 lg:py-9">
          {page === 'dashboard' && <Dashboard key={refreshKey} />}
          {page === 'clients' && <Clients key={refreshKey} />}
          {page === 'followups' && <FollowUps key={refreshKey} />}
          {page === 'activity' && <Activity key={refreshKey} />}
          {page === 'settings' && <Settings settings={settings} />}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return <ToastProvider><Shell /></ToastProvider>
}
