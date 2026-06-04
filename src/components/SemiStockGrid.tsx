'use client'
import type { SemiStock } from '@/types'

const CATEGORY_LABEL: Record<string, string> = {
  gpu: 'GPU',
  foundry: '파운드리',
  memory: '메모리',
  equipment: '장비',
  etf: 'ETF',
}

export default function SemiStockGrid({ stocks, source }: { stocks: SemiStock[]; source: string }) {
  const categories = ['gpu', 'foundry', 'memory', 'equipment', 'etf'] as const

  return (
    <div>
      {categories.map(cat => {
        const group = stocks.filter(s => s.category === cat)
        if (!group.length) return null
        return (
          <div key={cat} className="mb-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="h-px flex-1 bg-c-border" />
              <span className="font-mono text-[9px] tracking-widest text-slate-700 uppercase">{CATEGORY_LABEL[cat]}</span>
              <div className="h-px flex-1 bg-c-border" />
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {group.map(s => (
                <div key={s.ticker} className="hover-card rounded-xl border border-c-border bg-c-card p-3">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="font-mono text-xs font-medium" style={{ color: s.color }}>{s.ticker}</span>
                    <span className="rounded px-1 py-0.5 font-mono text-[8px] text-slate-700 border border-c-border">
                      {s.marketCap}
                    </span>
                  </div>
                  <p className="mb-2 text-[10px] text-slate-600">{s.nameKo}</p>
                  <p className="font-mono text-base font-medium text-slate-100">
                    ${s.price > 0 ? s.price.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '—'}
                  </p>
                  <p className="font-mono text-xs" style={{ color: s.changePercent >= 0 ? '#22c55e' : '#f43f5e' }}>
                    {s.changePercent >= 0 ? '▲' : '▼'} {Math.abs(s.changePercent).toFixed(2)}%
                  </p>
                </div>
              ))}
            </div>
          </div>
        )
      })}
      <p className="mt-1 text-right font-mono text-[9px] text-slate-800">
        source: {source === 'live' ? 'Yahoo Finance (실시간)' : 'Demo data'} · 15분 지연 가능
      </p>
    </div>
  )
}
