'use client'
import { useEffect, useState } from 'react'

export default function Header() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleString('ko-KR', { hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-c-border bg-c-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="relative flex h-7 w-7 items-center justify-center">
            <div className="absolute h-7 w-7 rounded-full border border-c-cyan/30 animate-ping opacity-20" />
            <div className="h-4 w-4 rounded-full border border-c-cyan/60 bg-c-cyan/10 flex items-center justify-center">
              <div className="h-1.5 w-1.5 rounded-full bg-c-cyan" />
            </div>
          </div>
          <div>
            <div className="font-mono text-sm font-medium tracking-[0.2em] text-slate-200">
              MACRO RADAR
            </div>
            <div className="font-mono text-[9px] tracking-widest text-slate-700 uppercase">
              COT · AI Semiconductor · v0.1
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[10px] text-slate-700 md:block">{time}</span>
          <div className="flex items-center gap-1.5 rounded-full border border-emerald-900/50 bg-emerald-950/30 px-3 py-1">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-c-green" />
            <span className="font-mono text-[10px] tracking-widest text-c-green">LIVE</span>
          </div>
          <div className="hidden items-center gap-1.5 rounded border border-c-border px-2 py-1 md:flex">
            <span className="font-mono text-[9px] text-slate-700">CFTC · Yahoo Finance</span>
          </div>
        </div>
      </div>
    </header>
  )
}
