import { useEffect, useMemo, useState } from 'react'
import { ChartBar, ChartLine, Clock, Download, Globe, Heart, MagnifyingGlass, ShareNetwork, Users } from '@phosphor-icons/react'
import { fmt, t, type Lang } from './i18n'
import { accounts as seedAccounts, posts as seedPosts, weekly, platformReach, engagement, type Platform } from './data'

const PLATFORMS: Platform[] = ['Instagram', 'TikTok', 'X', 'LinkedIn', 'YouTube']
const KEY = 'pulse-analytics-lang'

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'))
  const [tab, setTab] = useState<'overview' | 'content' | 'audience'>('overview')
  const [platform, setPlatform] = useState<'all' | Platform>('all')
  const [range, setRange] = useState<'7' | '30' | '90'>('30')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<'recent' | 'reach' | 'engagement'>('recent')
  const [accs, setAccs] = useState(seedAccounts)
  const [notice, setNotice] = useState('')
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; localStorage.setItem(KEY, lang) }, [lang])
  const tr = (k: string) => t(lang, k)
  const mult = range === '7' ? 0.28 : range === '90' ? 2.6 : 1
  const filtered = useMemo(() => {
    let list = seedPosts.filter(p => (platform === 'all' || p.platform === platform) && (query.trim() === '' || (p.caption + p.campaign).toLowerCase().includes(query.toLowerCase())))
    if (sort === 'reach') list = [...list].sort((a, b) => b.reach - a.reach)
    else if (sort === 'engagement') list = [...list].sort((a, b) => engagement(b) - engagement(a))
    else list = [...list].sort((a, b) => b.date.localeCompare(a.date))
    return list
  }, [platform, query, sort])
  const totals = useMemo(() => ({
    reach: Math.round(filtered.reduce((s, p) => s + p.reach, 0) * mult),
    likes: Math.round(filtered.reduce((s, p) => s + p.likes, 0) * mult),
    followers: accs.filter(a => a.connected).reduce((s, a) => s + a.followers, 0),
    eng: filtered.length ? filtered.reduce((s, p) => s + engagement(p), 0) / filtered.length * 100 : 0,
  }), [filtered, mult, accs])
  const maxWeekly = Math.max(...weekly.map(w => w.value))
  const maxReach = Math.max(...platformReach.map(p => p.value))
  const toggle = (id: string) => setAccs(a => a.map(x => x.id === id ? { ...x, connected: !x.connected } : x))
  const exportCsv = () => {
    const rows = [['post', 'platform', 'reach', 'likes', 'comments', 'shares'], ...filtered.map(p => [p.id, p.platform, String(p.reach), String(p.likes), String(p.comments), String(p.shares)])]
    const blob = new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'pulse-report.csv'; a.click(); URL.revokeObjectURL(a.href)
    setNotice(tr('exported'))
  }
  const tabs = [{ id: 'overview' as const, label: tr('navOverview') }, { id: 'content' as const, label: tr('navContent') }, { id: 'audience' as const, label: tr('navAudience') }]
  const kpis = [
    { label: tr('reach'), value: fmt(totals.reach, lang), icon: <ChartLine size={20} /> },
    { label: tr('followers'), value: fmt(totals.followers, lang), icon: <Users size={20} /> },
    { label: tr('engagement'), value: `${totals.eng.toFixed(1)}%`, icon: <Heart size={20} /> },
    { label: tr('likes'), value: fmt(totals.likes, lang), icon: <ShareNetwork size={20} /> },
  ]
  return (
    <div className="min-h-screen bg-white text-[#181818]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-2 focus:bg-white">Skip</a>
      <header className="sticky top-4 z-20 mx-auto max-w-6xl px-4">
        <nav className="flex items-center justify-between gap-4 rounded-2xl border border-[#e3e3e3] bg-white/90 px-4 py-3 shadow-sm backdrop-blur">
          <span className="title-1 font-semibold">{tr('appName')}</span>
          <div className="hidden items-center gap-2 md:flex">
            {tabs.map(tb => <button key={tb.id} onClick={() => setTab(tb.id)} aria-current={tab === tb.id ? 'page' : undefined} className={`button-sm motion-hover rounded-full px-4 py-2 active:scale-[0.98] ${tab === tb.id ? 'bg-[#181818] text-white' : 'text-[#555] hover:bg-[#f5f5f5]'}`}>{tb.label}</button>)}
          </div>
          <div className="flex items-center gap-2">
            <span className="caption-4 rounded-full bg-[#EEF2FF] px-3 py-1 text-[#4F46E5]">{tr('demoBadge')}</span>
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="button-sm motion-hover flex items-center gap-2 rounded-full border border-[#e3e3e3] px-3 py-2 active:scale-[0.98]"><Globe size={16} />{tr('langSwitch')}</button>
          </div>
        </nav>
        <div className="mt-4 flex gap-2 overflow-x-auto md:hidden">
          {tabs.map(tb => <button key={tb.id} onClick={() => setTab(tb.id)} className={`button-sm shrink-0 rounded-full px-4 py-2 ${tab === tb.id ? 'bg-[#181818] text-white' : 'border border-[#e3e3e3]'}`}>{tb.label}</button>)}
        </div>
      </header>
      <main id="main" className="mx-auto max-w-6xl px-4 pb-16">
        <section className="pt-12 pb-8">
          <h1 className="heading-1 hero-gradient max-w-[680px]">{tr('heroTitle')}</h1>
          <p className="body-3 mt-4 max-w-[680px] text-[#555]">{tr('heroSub')}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button onClick={exportCsv} className="button-md motion-hover flex items-center gap-2 rounded-xl bg-[#4F46E5] px-3 py-2 text-white active:scale-[0.98]"><Download size={18} />{tr('export')}</button>
            <select value={range} onChange={e => setRange(e.target.value as '7' | '30' | '90')} aria-label={tr('range')} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2">
              <option value="7">{tr('range7')}</option><option value="30">{tr('range30')}</option><option value="90">{tr('range90')}</option>
            </select>
            {notice && <p role="status" className="caption-2 text-[#0F766E]">{notice}</p>}
          </div>
        </section>
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map(k => (
            <article key={k.label} className="rounded-2xl border border-[#e3e3e3] p-4">
              <div className="flex items-center justify-between text-[#4F46E5]">{k.icon}<span className="caption-5 text-[#777]">{tr('demoBadge')}</span></div>
              <p className="heading-5 mt-4">{k.value}</p><p className="caption-2 mt-1 text-[#555]">{k.label}</p>
            </article>
          ))}
        </section>
        {tab === 'overview' && (
          <section className="mt-8 grid gap-4 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#e3e3e3] p-4 sm:p-6">
              <h2 className="heading-6 flex items-center gap-2"><ChartBar size={20} className="text-[#4F46E5]" />{tr('weeklyEngagement')}</h2>
              <div className="mt-6 flex h-40 items-end gap-2" role="img" aria-label={tr('weeklyEngagement')}>
                {weekly.map(w => <div key={w.day} className="flex flex-1 flex-col items-center gap-2"><div className="motion-base w-full rounded-t-lg bg-[#4F46E5]" style={{ height: `${Math.round(w.value / maxWeekly * 120)}px` }} /><span className="caption-5">{w.day}</span></div>)}
              </div>
            </article>
            <article className="rounded-2xl border border-[#e3e3e3] p-4 sm:p-6">
              <h2 className="heading-6">{tr('reachByPlatform')}</h2>
              <ul className="mt-6 space-y-4">
                {platformReach.map(p => (
                  <li key={p.platform}><div className="flex justify-between"><span className="body-5">{p.platform}</span><span className="caption-2">{fmt(Math.round(p.value * mult), lang)}</span></div>
                  <div className="mt-2 h-2 rounded-full bg-[#f5f5f5]"><div className="motion-base h-2 rounded-full bg-[#4F46E5]" style={{ width: `${Math.round(p.value / maxReach * 100)}%` }} /></div></li>
                ))}
              </ul>
              <p className="body-6 mt-6 flex items-center gap-2 text-[#555]"><Clock size={16} />{tr('bestTime')}: {tr('bestTimeValue')}</p>
            </article>
          </section>
        )}
        {tab === 'audience' && (
          <section className="mt-8">
            <h2 className="heading-5">{tr('accounts')}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {accs.map(a => (
                <article key={a.id} className="rounded-2xl border border-[#e3e3e3] p-4">
                  <div className="flex items-center justify-between"><span className="title-3 font-semibold">{a.platform}</span><span className={`caption-4 rounded-full px-3 py-1 ${a.connected ? 'bg-[#ECFDF5] text-[#0F766E]' : 'bg-[#f5f5f5] text-[#555]'}`}>{a.connected ? tr('connected') : tr('disconnect')}</span></div>
                  <p className="body-6 mt-2 text-[#555]" dir="ltr">{a.handle}</p>
                  <p className="heading-6 mt-4">{fmt(a.followers, lang)}</p><p className="caption-2 text-[#555]">{tr('followers')}</p>
                  <button onClick={() => toggle(a.id)} className="button-sm motion-hover mt-4 rounded-xl border border-[#e3e3e3] px-3 py-2 active:scale-[0.98]">{a.connected ? tr('disconnect') : tr('connect')}</button>
                </article>
              ))}
            </div>
            <p className="body-3 mt-8 max-w-[680px] text-[#555]">{tr('audienceGrowth')}</p>
          </section>
        )}
        {(tab === 'overview' || tab === 'content') && (
          <section className="mt-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="heading-5">{tr('topPosts')}</h2>
              <div className="flex flex-wrap gap-2">
                <div className="flex items-center gap-2 rounded-xl border border-[#e3e3e3] px-3 py-2"><MagnifyingGlass size={16} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder={tr('searchPh')} aria-label={tr('searchPosts')} className="w-40 bg-transparent text-sm outline-none sm:w-56" /></div>
                <select value={platform} onChange={e => setPlatform(e.target.value as 'all' | Platform)} aria-label={tr('platform')} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2"><option value="all">{tr('allPlatforms')}</option>{PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}</select>
                <select value={sort} onChange={e => setSort(e.target.value as 'recent' | 'reach' | 'engagement')} aria-label={tr('sortBy')} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2"><option value="recent">{tr('sortRecent')}</option><option value="reach">{tr('sortReach')}</option><option value="engagement">{tr('sortEngagement')}</option></select>
                {(query || platform !== 'all') && <button onClick={() => { setQuery(''); setPlatform('all') }} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2">{tr('clearFilters')}</button>}
              </div>
            </div>
            {filtered.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-[#e3e3e3] p-8 text-center"><p className="body-3">{tr('noPosts')}</p><button onClick={() => { setQuery(''); setPlatform('all') }} className="button-sm mt-4 rounded-xl bg-[#181818] px-3 py-2 text-white">{tr('clearFilters')}</button></div>
            ) : (
              <ul className="mt-4 space-y-4">
                {filtered.map(p => (
                  <li key={p.id} className="rounded-2xl border border-[#e3e3e3] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2"><span className="caption-4 rounded-full bg-[#EEF2FF] px-3 py-1 text-[#4F46E5]">{p.platform} · {p.campaign}</span><span className="caption-2 text-[#777]">{p.date}</span></div>
                    <p className="title-3 mt-3 font-semibold">{p.caption}</p>
                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-[#555]">
                      <span>{tr('reach')}: {fmt(p.reach, lang)}</span><span>{tr('likes')}: {fmt(p.likes, lang)}</span><span>{tr('comments')}: {fmt(p.comments, lang)}</span><span>{tr('shares')}: {fmt(p.shares, lang)}</span><span>{tr('clicks')}: {fmt(p.clicks, lang)}</span><span>{tr('engagement')}: {(engagement(p) * 100).toFixed(1)}%</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
        <section className="mt-16 rounded-2xl bg-[#181818] p-8 text-white">
          <p className="heading-3 max-w-[680px]">{tr('tagline')}</p>
          <p className="body-3 mt-4 text-[#c9c9c9]">{tr('topCampaign')}: Tips series · {fmt(305968, lang)} {tr('reach')}</p>
        </section>
      </main>
      <footer className="border-t border-[#e3e3e3] py-8"><div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-4"><p className="caption-2 text-[#777]">{tr('footerNote')}</p><div className="flex gap-4"><a href="#" className="caption-2">{tr('privacy')}</a><a href="#" className="caption-2">{tr('terms')}</a></div></div></footer>
    </div>
  )
}
